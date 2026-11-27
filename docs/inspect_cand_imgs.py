import os
from PIL import Image

image_list = [
    'public/servicio-diagnostico.jpg',
    'public/images/Home/servicio-oftalmologico.jpg',
    'public/images/optica-3.jpg',
    'public/images/optica-4.jpg',
    'public/images/optica-5.jpg',
    'public/images/optica-6.jpg',
    'public/images/optica-7.jpg',
    'public/images/optica-8.jpg',
    'public/images/optica-9.jpg',
    'public/images/optica-13.jpg',
    'public/images/482978689_1099509335314049_1066873731443505619_n.jpg',
    'public/images/484065280_1099508648647451_2833179640913042110_n.jpg',
    'public/images/484071119_1099509648647351_6547149276267006350_n.jpg',
    'public/images/484072299_1099508651980784_4031964184557225031_n.jpg',
    'public/images/484073225_1099508658647450_3318135076115312691_n.jpg'
]

for p in image_list:
    if os.path.exists(p):
        im = Image.open(p)
        print(f"{p}: size={im.size}, aspect={im.width/im.height:.2f}")
