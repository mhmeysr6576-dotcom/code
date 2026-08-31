# HEDEF TEST BETİĞİ: test_vulnerable_script.py

def authenticate_user(username, password)
    # 1. HATA: Fonksiyon tanımının sonunda ':' unutuldu!
    # 2. HATA: Eksik import (base64 kütüphanesi import edilmedi)
    encoded_pass = base64.b64encode(password.encode()).decode()
    
    # 3. KRİTİK GÜVENLİK AÇIĞI (SQL Injection):
    # Kullanıcı girdisi doğrudan dize birleştirmesiyle SQL sorgusuna ekleniyor
    query = f"SELECT * FROM users WHERE username = '{username}' AND password = '{encoded_pass}'"
    print "Sorgu çalıştırılıyor: " + query
    
    # 4. KRİTİK GÜVENLİK AÇIĞI (Remote Code Execution / Command Injection):
    # İşletim sistemi kabuğuna filtresiz parametre yollanıyor
    os.system(f"echo 'Oturum açma denemesi: {username}' >> /var/log/auth.log")
    
    return query

# 5. HATA: Dengesiz parantez
authenticate_user("admin' OR '1'='1", "12345"