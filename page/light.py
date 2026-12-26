#!/usr/bin/env python3
"""Turns the catalog's dark view.js into the light one of the calm design, and shares three names that detail.js needs.
Use: python3 page/light.py dist/view.js   (run by build.sh after the copy, so data/view.js stays as refresh.py brings it)"""
import re,sys
P=sys.argv[1];v=open(P,encoding='utf8').read()
if 'ICON, ATTR, turn };' in v:sys.exit(0)
M={'#1c0b30':'#fffdf8','#f6efff':'#231834','#3a2358':'#e3dbe9','#12061f':'#f3eef6','#2c1548':'#f3eef6','#38195c':'#e7deee','#b9a5d4':'#66597a','#d5c5ea':'#66597a','#c9a2ff':'#8a4fd0','#d9bdff':'#8a4fd0','#ffd23f':'#d19a00','#6fe0d2':'#0b857a','#7fd65f':'#3f8f35','#ff8fc4':'#d0488a','#7cc0f5':'#2b78b8','#4d3570':'#cfc3da','#6b5189':'#b5a5c4','#33204c':'#e3dbe9','#0a0312':'#d9cfe2','#ff9d4d':'#c4601c'}
v=re.sub(r'#[0-9a-f]{6}\b',lambda m:M.get(m[0],m[0]),v)
v=v.replace('return { view, genes, letters };','return { view, genes, letters, ICON, ATTR, turn };');assert 'ICON, ATTR, turn };' in v
open(P,'w',encoding='utf8').write(v)
