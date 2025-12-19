cipher_text= "fbehu vfhxulwb"
k=3
plain_text = " "
for i in range (len(cipher_text)):
    x = cipher_text[i]
    if x ==" ":
        plain_text+= " "
    else:
        c = chr (((ord(x)-k -97)%26)+97)
        plain_text+=c
print(plain_text)
