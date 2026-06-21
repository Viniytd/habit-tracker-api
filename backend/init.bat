@echo off

echo Instalando dependencias do projeto...
call npm install

echo.
echo Iniciando Docker Desktop...
start "" "C:\Program Files\Docker\Docker\Docker Desktop.exe"
timeout /t 2 /nobreak >nul

echo.
echo Iniciando os containers (Docker)...
docker compose up -d

echo.
echo Aguardando o banco de dados inicializar...
timeout /t 18 /nobreak >nul

echo.
echo Gerando o Prisma Client...
call npx prisma generate

echo.
echo Rodando as migrations...
call npx prisma migrate dev --name init

echo.
echo Executando o seed do banco de dados...
call npx prisma db seed

echo.
echo Iniciou o servidor http://localhost:3000/
call npm run dev
