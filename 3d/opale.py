# The opal of the Opale site: a white cabochon, one raking light, rendered with Cycles.
# Usage: blender -b -P opale.py -- <out.png> [--rot DEG] [--palette P] [--fire 0..1] [--light]
#                                   [--shape cabochon|shard] [--seed N] [--res WxH] [--samples N]
# A shard is a chip broken off the stone, for a tool: the seed gives each tool its own break.
import bpy, bmesh, math, random, sys
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = args[0] if args and not args[0].startswith('--') else '/tmp/opale.png'
def opt(name, default):
    return args[args.index(name) + 1] if name in args else default
ROT = float(opt('--rot', 18))
PALETTE = opt('--palette', 'white')  # white | sok | fret | trueflac
LIGHT = '--light' in args  # lit for a light page: a bright room, a softer key
SHARD = '--shape' in args and opt('--shape', '') == 'shard'
# On a light page a shard needs a stronger fire to hold its colour (see the knobs below).
FIRE = float(opt('--fire', 1.4 if SHARD and LIGHT else 1.0))
RES = tuple(int(x) for x in opt('--res', '1600x1000').split('x'))
SAMPLES = int(opt('--samples', 96))
SHAPE = 'shard' if SHARD else 'cabochon'
SEED = int(opt('--seed', 1))
# Lighting knobs. A shard's flat faces each take one tone, so in the bright room of a light
# page its top faces turned page-white: a shard gets a darker room, a stronger side light and
# a lower camera (more of the flanks, less of the top). Chosen by the user 2026-12-11.
AMBIENT = float(opt('--ambient', 0.3 if SHARD else 0.62))  # grey level of the room on a light page
TOP = float(opt('--top', 30 if SHARD and LIGHT else 90))   # the light from above
KEY = float(opt('--key', (320 if SHARD else 160) if LIGHT else 300))
CAM_Z = float(opt('--cam-z', 2.2 if SHARD else 3.4))

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# ---------- Render: GPU (Metal), denoised, light on bounces ----------
scene.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.refresh_devices()
for d in prefs.devices:
    d.use = d.type == 'METAL'
scene.cycles.device = 'GPU'
scene.cycles.samples = SAMPLES
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.02
scene.cycles.use_denoising = True
scene.cycles.denoiser = 'OPENIMAGEDENOISE'
scene.cycles.max_bounces = 6
scene.cycles.diffuse_bounces = 2
scene.cycles.glossy_bounces = 4
scene.cycles.transmission_bounces = 6
scene.cycles.blur_glossy = 0.5
scene.render.resolution_x, scene.render.resolution_y = RES
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.image_settings.compression = 30
# Khronos PBR Neutral keeps the hue of a bright flash; AgX washes warm flashes to beige.
scene.view_settings.view_transform = 'Khronos PBR Neutral'
scene.view_settings.look = 'None'

# ---------- World: black, with a faint cool sky so the polish is never dead ----------
world = bpy.data.worlds.new('Black'); scene.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (AMBIENT, AMBIENT, AMBIENT * 0.97, 1) if LIGHT else (0.004, 0.0045, 0.005, 1)

def cabochon():
    """A flat-backed cabochon, slightly irregular."""
    bpy.ops.mesh.primitive_uv_sphere_add(segments=160, ring_count=80, radius=1)
    stone = bpy.context.object
    stone.scale = (1.42, 1.0, 0.5)
    bpy.ops.object.transform_apply(scale=True)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.bisect(plane_co=(0, 0, -0.08), plane_no=(0, 0, 1), clear_inner=True, use_fill=True)
    bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.shade_smooth()
    stone.location.z = 0.08
    tex = bpy.data.textures.new('Hand', 'CLOUDS'); tex.noise_scale = 1.8
    mod = stone.modifiers.new('Hand', 'DISPLACE'); mod.texture = tex; mod.strength = 0.02
    return stone

def shard():
    """A chip broken off the stone: flat fracture faces with softened edges, one side
    still domed like the polished cabochon, resting on its broken base."""
    rnd = random.Random(SEED)
    bm = bmesh.new()
    # The broken faces: random points on a squashed, elongated blob.
    for _ in range(26):
        a, b = rnd.uniform(0, 2 * math.pi), rnd.uniform(-1, 1)
        r = math.sqrt(1 - b * b)
        bm.verts.new((1.25 * r * math.cos(a) * rnd.uniform(0.75, 1.0),
                      0.7 * r * math.sin(a) * rnd.uniform(0.75, 1.0),
                      0.55 * b * rnd.uniform(0.8, 1.0)))
    bmesh.ops.convex_hull(bm, input=bm.verts)
    # Rest it on a flat break.
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, -0.18),
                           plane_no=(0, 0, 1), clear_inner=True)
    bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary])
    bmesh.ops.bevel(bm, geom=bm.edges[:], offset=0.035, segments=4, affect='EDGES', profile=0.5, clamp_overlap=True)
    me = bpy.data.meshes.new('Shard'); bm.to_mesh(me); bm.free()
    stone = bpy.data.objects.new('Shard', me); bpy.context.collection.objects.link(stone)
    bpy.context.view_layer.objects.active = stone; stone.select_set(True)
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(40))
    stone.location.z = 0.18
    # Conchoidal ripples on the breaks, very faint.
    sub = stone.modifiers.new('Fine', 'SUBSURF'); sub.levels = sub.render_levels = 2; sub.subdivision_type = 'SIMPLE'
    tex = bpy.data.textures.new('Break', 'CLOUDS'); tex.noise_scale = 0.6
    mod = stone.modifiers.new('Break', 'DISPLACE'); mod.texture = tex; mod.strength = 0.012
    return stone

# ---------- The stone ----------
stone = shard() if SHAPE == 'shard' else cabochon()
stone.name = 'Opale'
stone.rotation_euler.z = math.radians(ROT)

m = bpy.data.materials.new('Opale'); m.use_nodes = True; stone.data.materials.append(m)
N = m.node_tree.nodes; Lk = m.node_tree.links
def node(t, **kw):
    n = N.new(t)
    for k, v in kw.items():
        if k in n.inputs: n.inputs[k].default_value = v
        else: setattr(n, k, v)
    return n
def link(a, b): Lk.new(a, b)

bsdf = N['Principled BSDF']
# White opal is not plaster: a milky, slightly blue body that lets light in.
bsdf.inputs['Base Color'].default_value = (0.86, 0.88, 0.9, 1)
bsdf.inputs['Subsurface Weight'].default_value = 1.0
bsdf.inputs['Subsurface Radius'].default_value = (0.7, 0.85, 1.0)
bsdf.inputs['Subsurface Scale'].default_value = 0.06
bsdf.inputs['Roughness'].default_value = 0.25
bsdf.inputs['IOR'].default_value = 1.45
bsdf.inputs['Coat Weight'].default_value = 1.0
bsdf.inputs['Coat Roughness'].default_value = 0.015
bsdf.inputs['Coat IOR'].default_value = 1.45

# Play of colour. Domains of ordered silica, torn and organic (warped cells), each with
# its own orientation; a domain lights up only around its own angle of view, and inside
# a domain the colour runs in fine striations, like real fire.
coord = node('ShaderNodeTexCoord')
warp = node('ShaderNodeTexNoise', Scale=1.6, Detail=8.0, Roughness=0.62)
link(coord.outputs['Object'], warp.inputs['Vector'])
wv = node('ShaderNodeVectorMath', operation='MULTIPLY_ADD')
wv.inputs[1].default_value = (0.9, 0.9, 0.9)
link(warp.outputs['Color'], wv.inputs[0]); link(coord.outputs['Object'], wv.inputs[2])
cells = node('ShaderNodeTexVoronoi', Scale=3.2, Randomness=1.0)
link(wv.outputs['Vector'], cells.inputs['Vector'])
edge = node('ShaderNodeTexVoronoi', feature='DISTANCE_TO_EDGE', Scale=3.2, Randomness=1.0)
link(wv.outputs['Vector'], edge.inputs['Vector'])
cell = node('ShaderNodeSeparateColor'); link(cells.outputs['Color'], cell.inputs['Color'])
lw = node('ShaderNodeLayerWeight', Blend=0.5)
geo = node('ShaderNodeNewGeometry')
cdir = node('ShaderNodeVectorMath', operation='MULTIPLY_ADD')
cdir.inputs[1].default_value = (2.0, 2.0, 2.0); cdir.inputs[2].default_value = (-1.0, -1.0, -1.0)
link(cells.outputs['Color'], cdir.inputs[0])
half = node('ShaderNodeVectorMath', operation='SUBTRACT')
link(geo.outputs['Normal'], half.inputs[0]); link(geo.outputs['Incoming'], half.inputs[1])
facing = node('ShaderNodeVectorMath', operation='DOT_PRODUCT')
link(half.outputs['Vector'], facing.inputs[0]); link(cdir.outputs['Vector'], facing.inputs[1])
# angle term: the stone's turn sweeps each domain through its own best angle
ang = node('ShaderNodeMath', operation='MULTIPLY_ADD'); ang.inputs[1].default_value = 1.6
link(facing.outputs['Value'], ang.inputs[0]); link(cell.outputs['Green'], ang.inputs[2])
ang2 = node('ShaderNodeMath', operation='MULTIPLY'); ang2.inputs[1].default_value = 6.2832
link(ang.outputs['Value'], ang2.inputs[0])
sine = node('ShaderNodeMath', operation='SINE'); link(ang2.outputs['Value'], sine.inputs[0])
lit = node('ShaderNodeMapRange'); lit.inputs['From Min'].default_value = 0.0; lit.inputs['From Max'].default_value = 1.0
link(sine.outputs['Value'], lit.inputs['Value'])
seam = node('ShaderNodeMapRange'); seam.inputs['From Min'].default_value = 0.0; seam.inputs['From Max'].default_value = 0.16
link(edge.outputs['Distance'], seam.inputs['Value'])
# striations along a direction per domain (Wave bands, broken by noise)
bands = node('ShaderNodeTexWave', wave_type='BANDS', bands_direction='DIAGONAL', Scale=14.0, Distortion=4.0, **{'Detail': 2.0})
link(wv.outputs['Vector'], bands.inputs['Vector'])
grain = node('ShaderNodeTexNoise', Scale=7.0, Detail=1.0)
link(wv.outputs['Vector'], grain.inputs['Vector'])
tex1 = node('ShaderNodeMath', operation='MULTIPLY_ADD'); tex1.inputs[1].default_value = 0.15; link(bands.outputs['Fac'], tex1.inputs[0]); link(grain.outputs['Fac'], tex1.inputs[2])
texr = node('ShaderNodeMapRange'); texr.inputs['From Min'].default_value = 0.3; texr.inputs['From Max'].default_value = 0.7
texr.inputs['To Min'].default_value = 0.15
link(tex1.outputs['Value'], texr.inputs['Value'])
m1 = node('ShaderNodeMath', operation='MULTIPLY'); link(lit.outputs['Result'], m1.inputs[0]); link(seam.outputs['Result'], m1.inputs[1])
m2 = node('ShaderNodeMath', operation='MULTIPLY'); link(m1.outputs['Value'], m2.inputs[0]); link(texr.outputs['Result'], m2.inputs[1])
# Not every domain is ordered: some stay milky (Blue channel as a gate).
gate = node('ShaderNodeMapRange'); gate.inputs['From Min'].default_value = 0.08; gate.inputs['From Max'].default_value = 0.2
link(cell.outputs['Blue'], gate.inputs['Value'])
mask = node('ShaderNodeMath', operation='MULTIPLY'); link(m2.outputs['Value'], mask.inputs[0]); link(gate.outputs['Result'], mask.inputs[1])
# hue: domain colour + small shift with angle and striation
hue = node('ShaderNodeMath', operation='MULTIPLY_ADD'); hue.inputs[1].default_value = 0.25
link(facing.outputs['Value'], hue.inputs[0]); link(cell.outputs['Red'], hue.inputs[2])
hue2 = node('ShaderNodeMath', operation='MULTIPLY_ADD'); hue2.inputs[1].default_value = 0.06
link(bands.outputs['Fac'], hue2.inputs[0]); link(hue.outputs['Value'], hue2.inputs[2])
frac = node('ShaderNodeMath', operation='FRACT'); link(hue2.outputs['Value'], frac.inputs[0])
ramp = node('ShaderNodeValToRGB'); cr = ramp.color_ramp; cr.interpolation = 'B_SPLINE'
# White opal fire: mostly greens and blues, with rarer oranges and reds.
PALETTES = {
    # White opal fire: mostly greens and blues, with rarer oranges and reds.
    'white': [(0.00, (0.10, 0.85, 0.35)), (0.22, (0.05, 0.55, 1.00)), (0.42, (0.30, 0.20, 1.00)),
              (0.58, (0.05, 0.75, 0.90)), (0.74, (1.00, 0.55, 0.05)), (0.88, (1.00, 0.15, 0.10)), (1.00, (0.10, 0.85, 0.35))],
    # S.O.K: the stone turned to its coral flash, still varied, from deep red to orange.
    'sok':   [(0.00, (1.00, 0.10, 0.06)), (0.30, (1.00, 0.30, 0.16)), (0.55, (1.00, 0.45, 0.10)),
              (0.75, (0.95, 0.16, 0.22)), (1.00, (1.00, 0.10, 0.06))],
    # Fret: signal yellow, from amber to a greenish gold.
    'fret':  [(0.00, (1.00, 0.62, 0.00)), (0.30, (1.00, 0.80, 0.00)), (0.55, (0.85, 0.85, 0.05)),
              (0.78, (1.00, 0.50, 0.02)), (1.00, (1.00, 0.62, 0.00))],
    # trueflac: the blue of its logo, from deep blue to cyan.
    'trueflac': [(0.00, (0.05, 0.40, 1.00)), (0.30, (0.10, 0.60, 1.00)), (0.55, (0.00, 0.80, 0.95)),
                 (0.78, (0.20, 0.35, 1.00)), (1.00, (0.05, 0.40, 1.00))],
}
stops = PALETTES[PALETTE]
cr.elements[0].position, cr.elements[0].color = stops[0][0], (*stops[0][1], 1)
cr.elements[1].position, cr.elements[1].color = stops[-1][0], (*stops[-1][1], 1)
for p, c in stops[1:-1]:
    cr.elements.new(p).color = (*c, 1)
link(frac.outputs['Value'], ramp.inputs['Fac'])
fire = ramp.outputs['Color']
power = node('ShaderNodeMath', operation='MULTIPLY'); power.inputs[1].default_value = (3.6 if PALETTE == 'white' else 2.4) * FIRE
link(mask.outputs['Value'], power.inputs[0])
pin = node('ShaderNodeTexVoronoi', Scale=22.0, Randomness=1.0)
link(wv.outputs['Vector'], pin.inputs['Vector'])
pinsep = node('ShaderNodeSeparateColor'); link(pin.outputs['Color'], pinsep.inputs['Color'])
pinmask = node('ShaderNodeMapRange'); pinmask.inputs['From Min'].default_value = 0.93; pinmask.inputs['From Max'].default_value = 1.0
link(pinsep.outputs['Green'], pinmask.inputs['Value'])
pinsize = node('ShaderNodeMapRange'); pinsize.inputs['From Min'].default_value = 0.35; pinsize.inputs['From Max'].default_value = 0.1
link(pin.outputs['Distance'], pinsize.inputs['Value'])
pinm = node('ShaderNodeMath', operation='MULTIPLY'); link(pinmask.outputs['Result'], pinm.inputs[0]); link(pinsize.outputs['Result'], pinm.inputs[1])
pinp = node('ShaderNodeMath', operation='MULTIPLY'); pinp.inputs[1].default_value = 5.0 * FIRE
link(pinm.outputs['Value'], pinp.inputs[0])
allp = node('ShaderNodeMath', operation='ADD'); link(power.outputs['Value'], allp.inputs[0]); link(pinp.outputs['Value'], allp.inputs[1])
link(fire, bsdf.inputs['Emission Color']); link(allp.outputs['Value'], bsdf.inputs['Emission Strength'])
# The fire also colours the body a little, so it sits inside the stone, not on it.
body = node('ShaderNodeMix', data_type='RGBA'); body.inputs['A'].default_value = (0.86, 0.88, 0.9, 1)
bk = node('ShaderNodeMath', operation='MULTIPLY'); bk.inputs[1].default_value = 0.5 * FIRE
link(mask.outputs['Value'], bk.inputs[0]); link(bk.outputs['Value'], body.inputs['Factor'])
link(fire, body.inputs['B']); link(body.outputs['Result'], bsdf.inputs['Base Color'])

# ---------- Floor: shadow only, the page shows through ----------
bpy.ops.mesh.primitive_plane_add(size=60)
bpy.context.object.is_shadow_catcher = True

# ---------- Light: one long softbox raking from the upper left, a faint kicker behind ----------
def light(name, loc, size, power, aim=(0, 0, 0.25), color=(1, 1, 1)):
    bpy.ops.object.light_add(type='AREA', location=loc)
    o = bpy.context.object; o.name = name; o.data.shape = 'RECTANGLE'
    o.data.size, o.data.size_y = size; o.data.energy = power; o.data.color = color
    o.rotation_euler = (Vector(aim) - o.location).to_track_quat('-Z', 'Y').to_euler()
    return o
light('Key', (-4.6, 0.4, 1.9), (0.6, 4.5), KEY)
light('Top', (-0.4, -0.6, 5.5), (2.2, 0.18), TOP)
light('Kicker', (3.0, 3.2, 1.4), (2.4, 0.3), 260, color=(0.85, 0.9, 1.0))

# ---------- Camera: a long lens, low, shallow focus ----------
bpy.ops.object.camera_add(location=(0.0, -8.6, CAM_Z))
cam = bpy.context.object; scene.camera = cam
cam.data.lens = 112 if SHAPE == 'shard' else 85  # a shard is small: come closer
target = Vector((0.0, 0.0, 0.18))
cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
cam.data.dof.use_dof = True
cam.data.dof.focus_distance = (cam.location - Vector((0.0, -0.4, 0.3))).length
cam.data.dof.aperture_fstop = 4.0

scene.render.filepath = OUT
bpy.ops.render.render(write_still=True)
