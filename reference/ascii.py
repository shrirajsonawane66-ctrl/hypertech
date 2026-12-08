from PIL import Image
im=Image.open(r'C:\Users\ADMIN\Downloads\hypertech\reference\p2_600.png').convert('L')
c=im.crop((9150,3960,9560,4300)).resize((90,70))
chars=' .:-=+*#%@'
for y in range(c.height):
    print(''.join(chars[min(9,(255-c.getpixel((x,y)))*10//256)] for x in range(c.width)))
