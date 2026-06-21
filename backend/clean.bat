@echo off
echo Parando containers...
docker-compose down -v

echo Removendo node_modules...
if exist node_modules (
    rmdir /s /q node_modules
)

echo Removendo generated...
if exist generated (
    rmdir /s /q generated
)

echo Removendo migrations...
if exist prisma\migrations (
    rmdir /s /q prisma\migrations
)

echo Removendo volumes...
if exist volumes (
    rmdir /s /q volumes
)

echo Limpeza concluida!
