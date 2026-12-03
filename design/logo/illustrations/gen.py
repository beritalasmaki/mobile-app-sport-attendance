f=lambda n:f"{n:.1f}"
def star4(cx,cy,R,cut=True):
    def s(R,cx,cy):
        k=R*.2
        return (f"M{f(cx)} {f(cy-R)} Q{f(cx+k)} {f(cy-k)} {f(cx+R)} {f(cy)} Q{f(cx+k)} {f(cy+k)} {f(cx)} {f(cy+R)} "
                f"Q{f(cx-k)} {f(cy+k)} {f(cx-R)} {f(cy)} Q{f(cx-k)} {f(cy-k)} {f(cx)} {f(cy-R)} Z")
    d=s(R,cx,cy)
    if cut: d+=" "+s(R*.42,cx,cy)
    return d
def crescent(p0,p1,c1,c2):
    return f"M{p0[0]} {p0[1]} Q{c1[0]} {c1[1]} {p1[0]} {p1[1]} Q{c2[0]} {c2[1]} {p0[0]} {p0[1]} Z"
def rr(x,y,w,h,r,fill=None): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"'+(f' fill="{fill}"' if fill else '')+'/>'
gap=lambda d,w:f'<path d="{d}" fill="#000" stroke="#000" stroke-width="{w}" stroke-linejoin="round"/>'
def svg(layers,free):
    defs="";body=""
    for i,(mask,shapes) in enumerate(layers):
        defs+=f'<mask id="m{i}" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="240"><rect x="-20" y="-20" width="240" height="240" fill="#fff"/>{mask}</mask>\n'
        body+=f'<g mask="url(#m{i})">{shapes}</g>\n'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">\n{defs}<g fill="currentColor">\n{body}{free}</g>\n</svg>\n'
def write(name,layers,free):
    s=svg(layers,free); s=s.replace('id="m','id="%s-m'%name).replace('url(#m','url(#%s-m'%name); open(name+".svg","w").write(s)

# 1 events
rib=crescent((26,182),(186,60),(172,196),(118,142)); sp=star4(172,32,22)
cells="".join(rr(x,y,18,18,5,"#000") for x in (50,80,110) for y in (100,128))
write("events",[( gap(rib,14)+gap(star4(172,32,22,False),10)+rr(34,84,132,7,0,"#000")+cells,
   rr(34,52,132,112,20)+rr(62,32,14,30,7)+rr(124,32,14,30,7))],
   f'<path d="{rib}"/><path d="{sp}" fill-rule="evenodd"/>')
# 2 messages
bub="M30 74Q30 50 54 50H128Q152 50 152 74V112Q152 136 128 136H88Q80 158 50 172Q62 154 58 136Q30 134 30 112Z"
sheet="M96 26H152L184 58V140Q184 164 160 164H96Z"
lines="".join(rr(x,y,w,10,5,"#000") for x,y,w in ((50,76,84),(50,96,58),(50,116,72)))
sheetlines=rr(160,112,16,8,4,"#000")+rr(160,130,16,8,4,"#000")+rr(160,148,16,8,4,"#000")
write("messages",[(gap(bub,14)+sheetlines,f'<path d="{sheet}"/>'),(lines,f'<path d="{bub}"/>')],
   f'<path d="{star4(36,32,20)}" fill-rule="evenodd"/>')
# 3 card
def fin(x,y,t): return (f'<rect x="{x}" y="{y}" width="26" height="26" rx="6" fill="#000"/><rect x="{x+5}" y="{y+5}" width="16" height="16" rx="3" fill="#fff"/>')
rotate=lambda s:f'<g transform="rotate(-9 100 106)">{s}</g>'
crib=crescent((22,176),(182,150),(70,206),(96,168))
inner=fin(48,78,0)+fin(48,110,0)+rr(84,78,10,10,3,"#000")+rr(100,92,10,10,3,"#000")+rr(84,106,10,10,3,"#000")+rr(84,122,26,10,3,"#000")+rr(124,82,30,9,4.5,"#000")+rr(124,100,22,9,4.5,"#000")
write("card",[(rotate(inner)+gap(crib,14)+gap(star4(170,36,22,False),10),rotate(rr(28,60,144,96,20)))],
   f'<path d="{crib}"/><path d="{star4(170,36,22)}" fill-rule="evenodd"/>')
