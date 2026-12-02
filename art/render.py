"""Renders the original concept stills. Needs `pip install bpy`.
Usage: python render.py <scene> <shot> [scale] [samples]"""
import bpy, bmesh, math, random, sys, os
from mathutils import Vector

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")
V = Vector

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    w = bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (0.0025, 0.0025, 0.0025, 1)

def mat(name, color=(0.8,0.8,0.8), rough=0.3, metal=0.0, trans=0.0, ior=1.45, coat=0.0, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    def put(k, v):
        if k in p.inputs: p.inputs[k].default_value = v
    put("Base Color", (*color, 1)); put("Roughness", rough); put("Metallic", metal)
    put("Transmission Weight", trans); put("IOR", ior); put("Coat Weight", coat)
    if emit:
        put("Emission Color", (*color, 1)); put("Emission Strength", emit)
    return m

GOLD = lambda r=0.22: mat("gold", (0.72,0.50,0.23), r, 1.0)
STEEL = lambda r=0.25: mat("steel", (0.55,0.54,0.52), r, 1.0)

def link(o):
    bpy.context.collection.objects.link(o); return o

def mesh(name, verts, faces, m, smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    for p in me.polygons: p.use_smooth = smooth
    o = bpy.data.objects.new(name, me); me.materials.append(m); return link(o)

def lathe(profile, m, loc=(0,0,0), seg=96):
    """Solid of revolution from (radius, z) pairs."""
    vs, fs = [], []
    for r, z in profile:
        for i in range(seg):
            a = 2*math.pi*i/seg
            vs.append((r*math.cos(a), r*math.sin(a), z))
    for j in range(len(profile)-1):
        for i in range(seg):
            a, b = j*seg+i, j*seg+(i+1)%seg
            fs.append((a, b, b+seg, a+seg))
    o = mesh("lathe", vs, fs, m); o.location = loc
    mod = o.modifiers.new("es", "EDGE_SPLIT"); mod.split_angle = math.radians(40)
    return o

def cyl(r, h, loc, m, bevel=0.02, rot=(0,0,0), seg=96):
    o = lathe([(0,-h/2),(r-bevel,-h/2),(r-bevel*0.3,-h/2+bevel*0.3),(r,-h/2+bevel),
               (r,h/2-bevel),(r-bevel*0.3,h/2-bevel*0.3),(r-bevel,h/2),(0,h/2)], m, loc, seg)
    o.rotation_euler = rot; return o

def box(size, loc, m, bevel=0.05, rot=(0,0,0), seg=5):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = V((v.co.x*size[0], v.co.y*size[1], v.co.z*size[2]))
    me = bpy.data.meshes.new("box"); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new("box", me); me.materials.append(m); link(o)
    o.location = loc; o.rotation_euler = rot
    if bevel:
        b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = seg
        for p in me.polygons: p.use_smooth = True
    return o

def torus(R, r, loc, m, rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=128,
                                     minor_segments=32, location=loc, rotation=rot)
    o = bpy.context.object; o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o

def aim(o, target):
    o.rotation_euler = (V(target)-o.location).to_track_quat('-Z','Y').to_euler()

def area(loc, target, energy, size, size_y=None, color=(1,0.95,0.9), cam=False):
    l = bpy.data.lights.new("a", "AREA"); l.energy = energy; l.color = color
    l.shape = 'RECTANGLE'; l.size = size; l.size_y = size_y or size
    o = bpy.data.objects.new("a", l); link(o); o.location = loc; aim(o, target)
    o.visible_camera = cam; return o

def camera(loc, target, lens, fstop=None, focus=None, shift=(0,0)):
    c = bpy.data.cameras.new("c"); c.lens = lens; c.shift_x, c.shift_y = shift
    o = bpy.data.objects.new("c", c); link(o); o.location = loc; aim(o, target)
    if fstop:
        c.dof.use_dof = True; c.dof.aperture_fstop = fstop
        c.dof.focus_distance = (V(focus or target)-V(loc)).length
    bpy.context.scene.camera = o; return o

def floor(color=(0.006,0.006,0.006), rough=0.18, z=0.0):
    return box((60,60,0.2), (0,0,z-0.1), mat("floor", color, rough), 0)

def backglow(y=7, z=1.5, energy=60, size=3, color=(1,0.62,0.3), x=0):
    """Soft pool of light on a back wall."""
    box((60,0.2,30), (0,y+0.2,5), mat("wall",(0.02,0.018,0.016),0.9), 0)
    area((x,y-1.6,z), (x,y,z), energy, size, color=color)

# ---------------------------------------------------------------- scenes
WARM, COOL = (1,0.72,0.42), (0.82,0.88,1.0)

def perfume(shot):
    floor(); backglow(6, 3.4, 45, 2.0)
    glass = mat("glass",(0.97,0.95,0.92),0.02,0,1.0,1.46)
    juice = mat("juice",(0.66,0.30,0.05),0.0,0,1.0,1.38)
    box((1.5,0.72,1.9),(0,0,0.95),glass,0.13)
    box((1.30,0.54,1.38),(0,0,0.90),juice,0.08)
    for i in range(-5,6):
        cyl(0.05,1.72,(i*0.135,0.43,0.95),glass,0.02,seg=32)
    cyl(0.23,0.16,(0,0,1.98),GOLD(0.3),0.02)
    cyl(0.17,0.10,(0,0,2.11),GOLD(0.15),0.015)
    box((0.66,0.5,0.56),(0,0,2.44),GOLD(0.2),0.05)
    box((0.52,0.012,0.012),(0,-0.37,0.58),GOLD(0.3),0.003)
    area((-2.6,0.6,2.2),(0,0,1.2),130,0.25,3.2,WARM)
    area((2.6,0.9,1.8),(0,0,1.2),160,0.18,3.0)
    area((0.5,-1.0,4.6),(0,0,1.5),70,1.6,0.5)
    area((0,1.6,0.9),(0,0,0.9),6,1.2,1.0,WARM)
    area((-1.8,-3.5,1.6),(0,0,1.2),12,2.0)
    if shot=="hero": camera((0.4,-9.2,2.0),(0,0,1.35),48,2.0,(0,-0.36,1.4),shift=(-0.23,0.02))
    elif shot=="cover": camera((1.5,-7.6,2.3),(0,0,1.3),72,1.8,(0,-0.36,1.4))
    else: camera((-1.5,-3.4,2.9),(0.05,0,2.0),85,0.9,(0,-0.25,2.3))

def beverage(shot):
    floor((0.008,0.006,0.005),0.12); backglow(5.5,2.4,40,2.0,(1,0.5,0.18),1.6)
    glass = mat("glass",(0.98,0.98,0.98),0.0,0,1.0,1.45)
    drink = mat("drink",(0.45,0.09,0.008),0.0,0,1.0,1.34)
    ice = mat("ice",(0.95,0.97,1.0),0.12,0,1.0,1.31)
    lathe([(0,0),(0.80,0),(0.86,0.05),(0.90,1.55),(0.885,1.57),(0.862,1.55),(0.82,0.24),(0.76,0.19),(0,0.19)],glass)
    lathe([(0,0.20),(0.755,0.20),(0.815,0.26),(0.842,0.98),(0,0.98)],drink)
    random.seed(4)
    for (p,s) in [((-0.28,0.05,0.92),0.55),((0.3,-0.2,0.98),0.5),((0.12,0.3,0.75),0.46)]:
        box((s,s,s),p,ice,0.09,(random.random(),random.random(),random.random()))
    for _ in range(260):
        a=random.random()*2*math.pi; z=random.uniform(0.25,1.2); r=0.865+0.03*z/1.5
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=random.uniform(0.004,0.017),
            location=(r*math.cos(a),r*math.sin(a),z))
        d=bpy.context.object; d.data.materials.append(glass); bpy.ops.object.shade_smooth()
    peel = mat("peel",(0.85,0.30,0.01),0.45)
    pts=[]; n=90
    for i in range(n+1):
        t=i/n; a=t*4.6
        c=V((-1.55+0.34*math.cos(a)+t*0.5, -0.5+0.30*math.sin(a), 0.07+0.05*math.sin(a*2)+0.05))
        pts+= [tuple(c+V((0,0,-0.07))), tuple(c+V((0.02,0.03,0.07)))]
    o=mesh("peel",pts,[(2*i,2*i+2,2*i+3,2*i+1) for i in range(n)],peel)
    o.modifiers.new("s","SOLIDIFY").thickness=0.03
    area((-2.8,0.5,1.8),(0,0,0.9),120,0.22,2.6,WARM)
    area((2.5,1.4,1.5),(0,0,0.8),140,0.3,2.4)
    area((0.3,1.8,0.7),(0,0,0.7),12,0.9,0.8,(1,0.55,0.2))
    area((0,-0.8,3.8),(0,0,0.5),55,1.4,0.7)
    area((-2,-3,1.2),(0,0,0.6),10,1.5)
    if shot=="cover": camera((0.3,-6.4,2.5),(-0.2,0,0.75),70,1.4,(0,-0.88,1.0))
    else: camera((2.4,-4.8,2.6),(-0.1,0,1.0),80,1.0,(0,-0.8,1.2))

def watch(shot):
    floor((0.007,0.007,0.007),0.35,-0.45)
    face = mat("dial",(0.006,0.007,0.009),0.35,0.6)
    leather = mat("leather",(0.018,0.011,0.007),0.55,0,0,1.45,0.15)
    cyl(1.5,0.36,(0,0,0),GOLD(0.18),0.08)
    torus(1.40,0.085,(0,0,0.19),GOLD(0.08))
    cyl(1.30,0.04,(0,0,0.17),face,0.005)
    for i in range(60):
        a=2*math.pi*i/60
        big = i%5==0
        r=1.12 if big else 1.2
        L=0.24 if big else 0.07
        box((0.045 if big else 0.012, L, 0.035 if big else 0.012),
            (r*math.sin(a), r*math.cos(a), 0.205), GOLD(0.1) if big else STEEL(0.3), 0.008, (0,0,-a), 2)
    def hand(ang,length,w,z,m,tail=0.16):
        a=math.radians(ang); c=(length-tail)/2
        box((w,length+tail,0.022),(c*math.sin(a),c*math.cos(a),z),m,0.008,(0,0,-a),2)
    hand(-55,0.70,0.085,0.25,GOLD(0.12)); hand(58,1.05,0.055,0.285,GOLD(0.12))
    hand(205,1.12,0.014,0.315,mat("sec",(0.75,0.72,0.66),0.3,1),0.32)
    cyl(0.07,0.12,(0,0,0.29),GOLD(0.15),0.02)
    torus(0.30,0.008,(0,-0.55,0.195),STEEL(0.2))
    for i in range(12):
        a=2*math.pi*i/12
        box((0.008,0.06,0.008),(0.24*math.sin(a),-0.55+0.24*math.cos(a),0.196),STEEL(0.3),0.002,(0,0,-a),1)
    box((0.01,0.25,0.012),(0.07,-0.50,0.21),GOLD(0.2),0.003,(0,0,-0.95),1)
    cyl(0.22,0.28,(1.66,0,0),GOLD(0.25),0.05,(0,math.pi/2,0))
    for i in range(32):
        a=2*math.pi*i/32
        box((0.27,0.022,0.022),(1.67,0.215*math.cos(a),0.215*math.sin(a)),GOLD(0.3),0.005,(a,0,0),1)
    for side in (1,-1):
        for sx in (-0.82,0.82):
            box((0.2,0.8,0.24),(sx,side*1.52,-0.03),GOLD(0.18),0.08,(-side*0.15,0,0))
        # strap: ribbon that curves down away from the case
        vs,n=[],40
        for i in range(n+1):
            t=i/n; y=side*(1.46+2.9*t); z=-0.02-0.40*min(1,(t*1.6))**2; w=0.70-0.14*t
            vs+=[(-w,y,z),(w,y,z)]
        fs=[(2*i,2*i+1,2*i+3,2*i+2) if side>0 else (2*i,2*i+2,2*i+3,2*i+1) for i in range(n)]
        s=mesh("strap",vs,fs,leather)
        so=s.modifiers.new("s","SOLIDIFY"); so.thickness=0.13; so.offset=0
        b=s.modifiers.new("b","BEVEL"); b.width=0.045; b.segments=3
        for sx in (-0.56,0.56):
            for i in range(2,n-1):
                t=i/n; y=side*(1.46+2.9*t); z=-0.02-0.40*min(1,(t*1.6))**2
                box((0.018,0.045,0.012),(sx*(1-0.12*t),y,z+0.068),mat("stitch",(0.35,0.24,0.12),0.7),0.004,seg=1)
    area((-4,2.5,3.0),(0,0,0),170,0.5,4.0,WARM)
    area((3.8,0.5,2.2),(0,0,0),110,0.35,4.0)
    area((0.5,3.8,3.5),(0,0,0),90,3.0,0.6)
    area((-1,-3,4.0),(0,0,0),30,2.5)
    if shot=="cover": camera((-2.4,-5.8,6.2),(0.1,0,0),78,1.1,(0,-0.3,0.2))
    else: camera((1.6,-3.0,2.5),(0.45,-0.1,0.15),80,0.5,(0.4,-0.3,0.25))

def loft(sections, m, subd=3, crease_ends=False):
    n=len(sections[0]); vs=[p for s in sections for p in s]; fs=[]
    for j in range(len(sections)-1):
        for i in range(n):
            a,b=j*n+i,j*n+(i+1)%n
            fs.append((a,b,b+n,a+n))
    fs.append(tuple(range(n))[::-1]); fs.append(tuple((len(sections)-1)*n+i for i in range(n)))
    o=mesh("loft",vs,fs,m)
    s=o.modifiers.new("s","SUBSURF"); s.levels=subd; s.render_levels=subd
    return o

def automotive(shot):
    floor((0.004,0.004,0.0045),0.14)
    paint = mat("paint",(0.012,0.012,0.014),0.2,0.85,0,1.45,1.0)
    glass = mat("cabin",(0.003,0.003,0.004),0.03,0.4,0,1.45,1.0)
    tyre = mat("tyre",(0.006,0.006,0.006),0.65)
    # x position, half width, bottom z, top z
    st=[(-4.25,0.55,0.52,0.86),(-3.9,1.00,0.34,1.04),(-3.0,1.16,0.28,1.20),(-1.9,1.17,0.27,1.25),
        (-0.6,1.12,0.27,1.22),(0.7,1.13,0.27,1.17),(1.9,1.17,0.28,1.08),(3.0,1.12,0.30,0.93),
        (3.9,0.92,0.34,0.74),(4.3,0.50,0.46,0.60)]
    def ring(x,w,lo,hi):
        h=hi-lo
        pts=[(0,lo),(w*0.82,lo),(w,lo+h*0.22),(w*0.99,lo+h*0.62),(w*0.86,hi-h*0.08),(w*0.5,hi),(0,hi+0.02)]
        full=pts+[(-y,z) for y,z in pts[-2:0:-1]]
        return [(x,y,z) for y,z in full]
    loft([ring(*s) for s in st], paint)
    cab=[(-2.8,0.80,1.12,1.20),(-1.8,0.86,1.12,1.68),(-0.7,0.83,1.12,1.90),(0.3,0.80,1.10,1.82),(1.6,0.84,1.05,1.14)]
    loft([ring(*s) for s in cab], glass)
    for x in (-2.75,2.75):
        for y in (-1.01,1.01):
            sgn=-1 if y<0 else 1
            torus(0.50,0.19,(x,y,0.69),tyre,(math.pi/2,0,0))
            torus(0.43,0.035,(x,y+sgn*0.17,0.69),STEEL(0.28),(math.pi/2,0,0))
            cyl(0.40,0.1,(x,y+sgn*0.02,0.69),mat("rim",(0.03,0.03,0.03),0.3,1),0.02,(math.pi/2,0,0))
            for i in range(10):
                a=2*math.pi*i/10
                box((0.045,0.05,0.36),(x+0.23*math.sin(a),y+sgn*0.17,0.69+0.23*math.cos(a)),STEEL(0.25),0.015,(0,a,0),2)
            cyl(0.09,0.12,(x,y+sgn*0.18,0.69),GOLD(0.25),0.02,(math.pi/2,0,0))
            torus(0.73,0.085,(x,sgn*1.14,0.69),paint,(math.pi/2,0,0))
    red = mat("tail",(1.0,0.03,0.01),0.4,0,0,1.45,0,9.0)
    led = mat("head",(1.0,0.86,0.65),0.4,0,0,1.45,0,12.0)
    for y in (-0.66,0.66):
        box((0.05,0.52,0.035),(-4.17,y*0.9,0.84),red,0.01,(0,0,0),2)
        box((0.20,0.40,0.028),(3.98,y,0.70),led,0.01,(0,0,-y*0.45),2)
    area((0,0.6,4.6),(0,0,1.0),420,10.0,0.7)
    area((-0.5,-4.0,2.6),(0,0,1.0),60,9.0,0.15,WARM)
    area((-7,1.5,1.8),(-3,0,1.0),200,0.3,3.0,WARM)
    area((7,2.0,1.8),(3,0,0.8),160,0.3,3.0,COOL)
    box((60,0.2,30),(0,9.2,5),mat("wall",(0.02,0.018,0.016),0.9),0)
    area((0,7.6,0.6),(0,9,1.2),160,9,0.8,WARM)
    if shot=="cover": camera((-6.2,-6.6,2.35),(-0.9,0,1.25),90,0.9,(-1.4,-0.9,1.4),shift=(0,0.03))
    else: camera((1.0,-12.5,3.4),(0.0,0,1.15),80,1.8,(0.0,-0.9,1.2))

def beauty(shot):
    floor((0.016,0.012,0.009),0.5); backglow(5,2.0,60,2.5,(1,0.66,0.42),-0.5)
    stone = mat("stone",(0.17,0.12,0.085),0.85)
    nt=stone.node_tree; p=nt.nodes["Principled BSDF"]
    noise=nt.nodes.new("ShaderNodeTexNoise"); noise.inputs["Scale"].default_value=22; noise.inputs["Detail"].default_value=8
    bump=nt.nodes.new("ShaderNodeBump"); bump.inputs["Strength"].default_value=0.35; bump.inputs["Distance"].default_value=0.08
    nt.links.new(noise.outputs["Fac"],bump.inputs["Height"]); nt.links.new(bump.outputs["Normal"],p.inputs["Normal"])
    cyl(1.05,0.7,(-0.55,0.1,0.35),stone,0.04)
    box((1.3,1.3,0.34),(1.15,-0.35,0.17),stone,0.03,(0,0,0.35))
    amber = mat("amber",(0.50,0.19,0.035),0.04,0,0.96,1.5)
    lathe([(0,0),(0.38,0),(0.42,0.05),(0.42,1.18),(0.36,1.30),(0.17,1.38),(0.16,1.50),(0,1.50)],amber,(-0.75,0.15,0.7))
    cyl(0.20,0.24,(-0.75,0.15,2.30),GOLD(0.22),0.025)
    lathe([(0,0),(0.12,0),(0.135,0.12),(0.105,0.34),(0.06,0.40),(0,0.41)],mat("bulb",(0.012,0.011,0.01),0.4),(-0.75,0.15,2.42))
    cream = mat("ceramic",(0.72,0.66,0.57),0.28,0,0,1.45,0.5)
    lathe([(0,0),(0.52,0),(0.57,0.06),(0.57,0.50),(0.54,0.54),(0,0.54)],cream,(0.05,-0.35,0.70))
    cyl(0.585,0.22,(0.05,-0.35,1.36),GOLD(0.3),0.035)
    lathe([(0,0),(0.24,0),(0.27,0.04),(0.27,1.05),(0.22,1.12),(0,1.12)],cream,(1.15,-0.35,0.34))
    cyl(0.18,0.32,(1.15,-0.35,1.61),GOLD(0.22),0.025)
    area((-4,-1.0,3.6),(0,0,1.0),190,0.8,0.8,(1,0.8,0.58))
    area((3.0,1.5,2.0),(0,0,1.2),110,0.3,2.5)
    area((0.5,-3.5,1.8),(0,0,1.0),22,2.5)
    area((0,1.8,2.8),(0,0,1.0),50,1.5,0.6,WARM)
    if shot=="cover": camera((0.6,-9.2,3.4),(0.1,0,1.45),70,1.4,(0.05,-0.9,1.2))
    else: camera((-2.6,-3.6,2.8),(-0.45,0,1.55),80,0.8,(-0.7,-0.2,1.7))

def fashion(shot):
    silk = mat("silk",(0.52,0.33,0.15),0.27,0.65,0,1.45,0.2)
    box((60,0.2,30),(0,3.4,5),mat("wall",(0.006,0.005,0.005),0.9),0)
    n,m=300,240
    vs=[]
    for j in range(m+1):
        v=j/m
        for i in range(n+1):
            u=i/n
            x=(u-0.5)*11
            z=(v-0.5)*8
            sweep=x*0.75 - z*0.55 + 1.3*math.sin(z*0.55+x*0.18)
            y=(0.55*math.sin(sweep*1.9) + 0.22*math.sin(sweep*4.3+1.1*math.sin(z*0.9))
               +0.09*math.sin(x*2.2+z*3.1)*math.sin(z*0.7+1) + 0.45*math.sin(x*0.42-z*0.5+2))
            vs.append((x,y,z+1.5))
    fs=[(j*(n+1)+i, j*(n+1)+i+1, (j+1)*(n+1)+i+1, (j+1)*(n+1)+i) for j in range(m) for i in range(n)]
    mesh("silk",vs,fs,silk)
    area((-5,-2.2,4.5),(-0.5,0,1.5),230,0.6,5.0,(1,0.86,0.66))
    area((5.5,-1.2,0.0),(0.5,0,1.5),90,0.5,4.0,COOL)
    area((1.0,-3.0,6.0),(0,0,2.0),60,3.0,0.6)
    if shot=="cover": camera((0,-9.0,1.5),(0,0,1.5),70,1.2,(0.3,-0.4,1.5))
    else: camera((-4.8,-5.2,2.6),(0.2,0,1.6),70,1.0,(0.1,-0.3,1.6))

SIZES={"hero":(2400,1350),"cover":(1600,1200),"detail":(1920,804)}

def main():
    name,shot=sys.argv[1],sys.argv[2]
    scale=float(sys.argv[3]) if len(sys.argv)>3 else 1.0
    samples=int(sys.argv[4]) if len(sys.argv)>4 else 72
    reset(); globals()[name](shot)
    s=bpy.context.scene; r=s.render
    s.render.engine="CYCLES"; c=s.cycles; c.samples=samples; c.use_denoising=True
    c.use_adaptive_sampling=True; c.adaptive_threshold=0.02; c.max_bounces=10; c.transmission_bounces=10
    c.sample_clamp_indirect=8
    w,h=SIZES[shot]; r.resolution_x=int(w*scale); r.resolution_y=int(h*scale)
    s.view_settings.view_transform="AgX"
    try: s.view_settings.look="AgX - Medium High Contrast"
    except Exception: pass
    os.makedirs(OUT,exist_ok=True)
    r.image_settings.file_format="PNG"; r.filepath=os.path.join(OUT,f"{name}-{shot}.png")
    bpy.ops.render.render(write_still=True)
main()
