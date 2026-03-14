# Instalar Git

## 1. Descargar e instalar

1. Ve a **https://git-scm.com/download/win**
2. Descarga el instalador (64-bit)
3. Ejecútalo y haz clic en *Next* en todo (valores por defecto)
4. Cierra y vuelve a abrir la terminal o Cursor

---

## 2. Una vez instalado Git

1. Haz doble clic en **GIT_SUBIR.bat** (en la carpeta Nex Lead)
2. Se creará el repositorio y el commit inicial
3. Luego:
   - Ve a **github.com** → **New repository** → nombre `replyrocket` → Create
   - Abre la carpeta Nex Lead en la terminal (o Cursor)
   - Ejecuta (sustituye TU_USUARIO por tu usuario de GitHub):

```
git remote add origin https://github.com/TU_USUARIO/replyrocket.git
git branch -M main
git push -u origin main
```

Te pedirá usuario y contraseña de GitHub (o un token si tienes 2FA).
