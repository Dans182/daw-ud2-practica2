# Calculadora de precios e impuestos

Proyecto desarrollado en JavaScript para calcular precios
de productos aplicando descuentos e impuestos.

## Requisitos

- Node.js
- npm

## Instalación

Clonar el repositorio:

    git clone URL_DEL_REPOSITORIO

Entrar en la carpeta:

    cd practica2-git-documentacion

Instalar las dependencias:

    npm install

## Uso

El proyecto proporciona tres funciones:

- calcularPrecioConImpuestos(): calcula el precio con impuestos.
- aplicarDescuento(): aplica un descuento porcentual.
- calcularPrecioFinal(): aplica descuento e impuestos.

Ejemplo:

    const precios = require('./src/precios');

    console.log(
        precios.calcularPrecioFinal(100, 10, 21)
    );

El resultado será 108.9.

## Documentación

La documentación de las funciones se genera mediante JSDoc.

Ejecutar:

    npm run docs

Los archivos HTML generados se guardan en docs/api.