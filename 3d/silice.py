# Silica spheres seen up close: the inside of an opal, disordered or ordered.
# Usage: blender -b -P silice.py -- <out.png> [--order 0..1] [--res WxH] [--samples N]
import bpy, math, random, sys
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = args[0] if args and not args[0].startswith('--') else '/tmp/silice.png'
def opt(name, default):
    return args[args.index(name) + 1] if name in args else default
ORDER = float(opt('--order', 1.0))
RES = tuple(int(x) for x in opt('--res', '1600x1000').split('x'))
SAMPLES = int(opt('--samples', 96))

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
# The graphics card of the machine: Metal on a Mac, OptiX (or else CUDA) on an Nvidia card,
# the CPU otherwise.
gpu = None
for kind in ('METAL', 'OPTIX', 'CUDA'):
    try:
        prefs.compute_device_type = kind
    except TypeError:  # not built for this system
        continue
    prefs.refresh_devices()
    if any(d.type == kind for d in prefs.devices):
        gpu = kind
        break
for d in prefs.devices: d.use = d.type == gpu
scene.cycles.device = 'GPU' if gpu else 'CPU'
print('Opale device:', gpu or 'CPU')
scene.cycles.samples = SAMPLES
scene.cycles.use_adaptive_sampling = True
scene.cycles.use_denoising = True
# The same denoiser on every machine: left on automatic, Blender would pick OptiX on an Nvidia card.
scene.cycles.denoiser = 'OPENIMAGEDENOISE'
scene.cycles.max_bounces = 8
scene.cycles.transmission_bounces = 8
scene.render.resolution_x, scene.render.resolution_y = RES
scene.render.film_transparent = False
scene.render.image_settings.file_format = 'PNG'
scene.view_settings.view_transform = 'Khronos PBR Neutral'
scene.view_settings.look = 'None'

world = bpy.data.worlds.new('Black'); scene.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.0, 0.0, 0.0, 1)

random.seed(7)
# Silica: glassy, faintly milky.
mat = bpy.data.materials.new('Silice'); mat.use_nodes = True
b = mat.node_tree.nodes['Principled BSDF']
b.inputs['Base Color'].default_value = (0.92, 0.93, 0.94, 1)
b.inputs['Transmission Weight'].default_value = 0.92
b.inputs['Subsurface Weight'].default_value = 0.0
b.inputs['Subsurface Scale'].default_value = 0.05
b.inputs['Roughness'].default_value = 0.06
b.inputs['IOR'].default_value = 1.45
b.inputs['Coat Weight'].default_value = 0.6

bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=0.5)
proto = bpy.context.object; proto.data.materials.append(mat); bpy.ops.object.shade_smooth()
proto.hide_render = True; proto.hide_viewport = True

# Three stacked layers of close-packed spheres (A, B, C sites), jittered by the disorder.
dis = 1.0 - ORDER
rows, cols = 22, 30
h = math.sqrt(3) / 2
layer_z = math.sqrt(2 / 3)
offsets = [(0.0, 0.0), (0.5, h / 3), (1.0, 2 * h / 3)]
for k in range(3):
    ox, oy = offsets[k]
    for r in range(rows):
        for c in range(cols):
            x = (c + (r % 2) * 0.5 + ox) - cols / 2
            y = (r * h + oy) - rows * h / 2
            z = -k * layer_z
            jx, jy, jz = (random.uniform(-1, 1) for _ in range(3))
            s = 1.0 - dis * random.uniform(0.0, 0.45)
            o = bpy.data.objects.new('s', proto.data)
            o.location = (x + jx * 0.6 * dis, y + jy * 0.6 * dis, z + jz * 0.8 * dis)
            o.scale = (s, s, s)
            scene.collection.objects.link(o)

# Light: the raking key of the stone, and, below, the light that passes through the stack.
def area(loc, size, power, color=(1, 1, 1), aim=(0, 0, 0)):
    bpy.ops.object.light_add(type='AREA', location=loc)
    o = bpy.context.object; o.data.shape = 'RECTANGLE'
    o.data.size, o.data.size_y = size; o.data.energy = power; o.data.color = color
    o.rotation_euler = (Vector(aim) - o.location).to_track_quat('-Z', 'Y').to_euler()
area((-14, -4, 9), (2, 22), 900)
area((10, 8, 6), (14, 1.5), 500, (0.85, 0.9, 1.0))
# Diffracted light only exists in order: a coloured glow under the stack, absent in disorder.
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, -3.2))
glow = bpy.context.object
gm = bpy.data.materials.new('Glow'); gm.use_nodes = True; glow.data.materials.append(gm)
gn = gm.node_tree.nodes; gl = gm.node_tree.links
em = gn.new('ShaderNodeEmission'); out = gn['Material Output']
grad = gn.new('ShaderNodeTexNoise'); grad.inputs['Scale'].default_value = 0.22; grad.inputs['Detail'].default_value = 1.0
tc = gn.new('ShaderNodeTexCoord'); mp = gn.new('ShaderNodeMapping')
ramp = gn.new('ShaderNodeValToRGB'); cr = ramp.color_ramp; cr.interpolation = 'B_SPLINE'
cr.elements[0].position = 0.32; cr.elements[0].color = (0.0, 0.8, 0.3, 1); cr.elements[1].position = 0.7; cr.elements[1].color = (1.0, 0.35, 0.05, 1)
for pos, c in ((0.45, (0.0, 0.4, 1.0)), (0.58, (0.35, 0.08, 1.0))):
    e = cr.elements.new(pos); e.color = (*c, 1)
gl.new(tc.outputs['Object'], mp.inputs['Vector']); gl.new(mp.outputs['Vector'], grad.inputs['Vector'])
gl.new(grad.outputs['Fac'], ramp.inputs['Fac']); gl.new(ramp.outputs['Color'], em.inputs['Color'])
em.inputs['Strength'].default_value = 1.5 * ORDER ** 2.5
gn.remove(gn['Principled BSDF']); gl.new(em.outputs['Emission'], out.inputs['Surface'])

bpy.ops.object.camera_add(location=(1.0, -6.5, 4.2))
cam = bpy.context.object; scene.camera = cam
cam.data.lens = 50
target = Vector((0.0, 1.0, -0.3))
cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
cam.data.dof.use_dof = True
cam.data.dof.focus_distance = (cam.location - target).length
cam.data.dof.aperture_fstop = 1.2

scene.render.filepath = OUT
bpy.ops.render.render(write_still=True)
