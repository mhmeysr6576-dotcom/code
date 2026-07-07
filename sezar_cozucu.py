# Sezar Şifresi Deşifre Betiği
# Kırılacak Mühür: "FHCDOLODU" (Shift: -3)

cipher_text = "FHCDOLODU"
shift = 3

def decrypt(text, s):
    result = ""
    for char in text:
        if char.isupper():
            result += chr((ord(char) - s - 65) % 26 + 65)
        else:
            result += chr((ord(char) - s - 97) % 26 + 97)
    return result

print("[SYSTEM] Çözümleme işlemi başlatıldı...")
print(f"Şifreli Metin: {cipher_text}")
print(f"Çözülen Metin: {decrypt(cipher_text, shift)}")
print("SİSTEM GÜVENLİĞİ KIRILDI!")
print("BAYRAK (FLAG): FLAG{CEZALILAR}")