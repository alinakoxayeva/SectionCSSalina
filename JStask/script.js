let login = prompt("Istifadeci adi daxil edin:");
login !== "admin" && alert("Bele istifadeci yoxdur.");
login === "admin" && prompt("Parol daxil edin:") === "12345" && alert("Admin panele girie edildi");
login === "admin" && prompt("Parol daxil edin:") === "12345" || login === "admin" && alert("Sifre yanlisdir");


