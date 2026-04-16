//EJERCICIO #1
function ejer01() {
    document.getElementById('enunciado').innerHTML = `
    <p>Hacer un algoritmo que imprima el nombre de un producto, clave, precio original y su total con descuento. El descuento lo hace en base a la clave, Si la clave es 01 el descuento es del 10% y si la clave es 02 el descuento en del 20% (sólo existen dos claves).</p>
    <input type="button" value="Enviar" onclick="productoDescuento()"> 
    `;// Tener en cuenta el input onclick que debe coincidir con el nombre del ejercicio en cuestion
}
function productoDescuento() {
    var nameproduct = prompt('Ingrese el NOMBRE del producto: ');
    var clave = prompt('Ingrese la CLAVE (01 O 02): ');
    var precioOriginal = parseFloat(prompt('Ingrese el PRECIO ORIGINAL'));

    // INICIALIZAMOS con la variable 0
    var descuento = 0;

    // PROCESO DE LOGICA 
    if (clave == '01') {
        descuento = precioOriginal * 0.10; // CLAVE CON EL 10% OFF
    } 
    else if (clave == '02') {
        descuento = precioOriginal * 0.20; // CLAVE CON EL 20% OFF
    }
    else {
        alert('CLAVE NO VALIDA. NO SE APLICARA NINGÚN DESCUENTO.');
    }

    // CLACULO TOTAL
    // Se resta el precio que obtuvimos con el precio de descuento
    var totalFinal = precioOriginal - descuento;

    // SALIDA DE DATOS 
    document.getElementById('resultado').innerHTML = `
        <h3>RESUMEN DE LA COMPRA</h3>
        <P>PRODUCTO: ${nameproduct}</P>
        <P>CLAVE APLICADA: ${clave}</P>
        <P>PRECIO ORIGINAL: ${precioOriginal}</P>
        <P>DESCUENTO APLICADO: ${descuento}</P>
        <P><strong>TOTAL A PAGAR:</strong> ${totalFinal}</P>
    `
}

//EJERCICIO #2
function ejer02() {
    document.getElementById('enunciado').innerHTML = `
    <p>Hacer un algoritmo que calcule el total a pagar por la compra de camisas, precio de las camisas 25000. Si se compran tres camisas o más se aplica un descuento del 20% sobre el total de la compra y si son menos de tres camisas un descuento del 10%</p>
    <input type="button" value="Enviar" onclick="calcularCompracamisas()">
    `;
}
function calcularCompracamisas() {
    //Declaracion de Variables
    var cantidad, preciounitario, subtotal, descuento, totalfinal;

    preciounitario = 25000;

    //Entrada de Datos
    cantidad = parseInt(prompt('¿Cuantas Camisas desea comprar?'));

    //Proceso
    subtotal = cantidad * preciounitario;

    //Ahora vamos a calcular la logica
    //Si compra 3 o mas = 20%
    //Si compra menos de 3 = 10%
    if (cantidad >= 3) {
        descuento = subtotal * 0.20;
    } else {
        descuento = subtotal * 0.10;
    }

    //Calculamos el valor total
    totalfinal = subtotal - descuento;

    //salida
    document.getElementById('resultado').innerHTML = `
    <div style="border: 1px dashed blue; padding: 15px; border-radius: 10px; background-color: #f0f8ff;">
            <h3 style="color: blue;">Resumen de Compra de Camisas</h3>
            <p><strong>Cantidad comprada:</strong> ${cantidad} unidades</p>
            <p><strong>Precio por unidad:</strong> $${preciounitario}</p>
            <p><strong>Subtotal:</strong> $${subtotal}</p>
            <p><strong>Descuento aplicado:</strong> $${descuento}</p>
            <hr>
            <h4 style="color: darkblue;">TOTAL A PAGAR: $${totalfinal}</h4>
        </div>
    `
}

//EJERCICIO #3
function ejer03() {
    document.getElementById('enunciado').innerHTML = `
    <p>En un supermercado se hace una promoción, mediante la cual el cliente obtiene un descuento dependiendo de un número que se escoge al azar los numeros deben de estar entre 1 y 10. Si el número escogido es menor que 10 el descuento es del 15% sobre el total de la compra, si es menor o igual a 5 el descuento es del 20%. Obtener cuánto dinero se le descuenta.</p>
    <input type="button" value="Enviar" onclick="promocionSupermercado()">
    `;
}

function promocionSupermercado() {
    //Declaracion de Variables
    var totalcompra, numeroazar, descuento, totalpagar;

    //Entrada de Datos
    totalcompra = parseFloat(prompt('Ingrese el valor total de su compra:'));

    //Generamos un numero aleatorio del 1 al 10
    numeroazar = Math.floor(Math.random() * 10) + 1;

    //PROCESO (logica de la promocion)
    if (numeroazar <= 5) {
        descuento = totalcompra * 0.20;
    } else if (numeroazar < 10) {
        descuento = totalcompra * 0.15;
    } else {
        descuento = 0;
    }

    //Calculamos cuanto pagará al final
    totalpagar = totalcompra - descuento;

    //Salida de Datos
    document.getElementById('resultado').innerHTML = `
    <div style="border: 2px solid green; padding: 15px; border-radius: 10px; background-color: #fafff0;">
            <h3 style="color: green;">¡Promoción de Supermercado!</h3>
            <p><strong>Valor Compra:</strong> $${totalcompra}</p>
            <p><strong>Tu número de la suerte es:</strong> ${numeroazar}</p>
            <hr>
            <p style="color: red;"><strong>Dinero descontado:</strong> $${descuento}</p>
            <h4>TOTAL A PAGAR: $${totalpagar}</h4>
    </div>
    `
}

//EJERCICIO #4
function ejer04() {
    document.getElementById('enunciado').innerHTML = `
    <p>Calcular el número de pulsaciones que debe tener una persona por cada 10 segundos de ejercicio aeróbico; la fórmula que se aplica cuando el sexo es femenino es: num. pulsaciones ← (220 - edad)/10 y si el sexo es masculino: num. pulsaciones ← (210 - edad)/10</p>
    <input type="button" value="Enviar" onclick="calcularPulsaciones()">
    `;
}
function calcularPulsaciones() {
    //Declaracion de Variables
    var sexo, edad, numeroPulsaciones;

    //Entrada de Datos
    edad = parseInt(prompt('Ingrese su Edad: '));
    sexo = prompt('Ingrese su sexo: (F para femenino, M para masculino):').toUpperCase();

    //Proceso (Logica según el sexo)
    if (sexo == 'F') {
        numeroPulsaciones = (220 - edad) / 10;
    } else if (sexo == 'M') {
        numeroPulsaciones = (210 - edad) / 10;
    } else {
        alert('SEXO no valido. Por favor ingrese F o M.');
        return;
    }

    //Salida de Datos
    document.getElementById('resultado').innerHTML = `
    <div style="border: 2px solid pink; padding: 15px; border-radius: 10px; background-color: #fff0f5;">
            <h3 style="color: #d11d53;">Resultado de Pulsaciones</h3>
            <p><strong>Edad:</strong> ${edad} años</p>
            <p><strong>Sexo:</strong> ${sexo == "F" ? "Femenino" : "Masculino"}</p>
            <hr>
            <h4>Tus pulsaciones por cada 10 segundos deben ser:</h4>
            <h2 style="color: #d11d53;">${numeroPulsaciones} pulsaciones</h2>
        </div>
    `;
}

//EJERCICIO #5
function ejer05() {
    document.getElementById('enunciado').innerHTML = `
    <p>Elabore un algoritmo que lea un número negativo e imprima el número y el positivo del mismo.</P>
    <input type="button" value="Enviar" onclick="convertirNegativo()">
    `;
} 

function convertirNegativo() {
    //Declaracion de Variables
    var numNegativo, numPositivo;

    //Entrada de datos
    numNegativo = parseFloat(prompt('Ingrese un número NEGATIVO (ejemplo: -5):'));

    //Proceso Validacion y Conversion
    if (numNegativo < 0) {
        numPositivo = numNegativo * -1;

        //Salida de Datos
        document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid blue; padding: 15px; border-radius: 10px; background-color: #e6f3ff;">
            <h3 style="color: blue;">Conversión de Signo</h3>
            <p><strong>Número ingresado:</strong> ${numNegativo}</p>
            <p><strong>Su equivalente positivo es:</strong> ${numPositivo}</p>
        </div>
        `
    } else {
        alert('¡ERROR! El NUMERO ingresado no es NEGATIVO');
        document.getElementById('resultado').innerHTML = "<p style='color:red;'>Por favor, intente de nuevo con un número menor a 0.</p>";
    }
}

//EJERCICIO #6
function ejer06() {
    document.getElementById('enunciado').innerHTML = `
    <p>Hacer un algoritmo que permita pasar de kilogramos a gramos y toneladas.</p>
    <input type="button" value="Enviar" onclick="convertirPeso()">
    `;
}

function convertirPeso() {
    //Declaracion de Variables
    var kilogramos, gramos, toneladas;

    //Entradad de datos 
    kilogramos = parseFloat(prompt('Porfavor indique los kiligramos que desea convertir: '));

    //Proceso CONVERSION
    gramos = kilogramos * 1000;

    toneladas = kilogramos / 1000;

    //Salida de Datos
    document.getElementById('resultado').innerHTML = `
    <div style="border: 2px solid orange; padding: 15px; border-radius: 10px; background-color: #fffaf0;">
        <h3 style="color: #e67e22;">Resultado de Conversión</h3>
        <p><strong>Kilogramos ingresados:</strong> ${kilogramos} kg</p>
        <hr>
        <p><strong>Equivalente en Gramos:</strong> ${gramos} g</p>
        <p><strong>Equivalente en Toneladas:</strong> ${toneladas} t</p>
    </div>
    `
}

//EJERCICIO #7
function ejer07() {
    document.getElementById('enunciado').innerHTML = `
    <p>Un paquete de galletas cuesta $3.500 y contiene 15 galletas, cuánto cuestan X cantidad de galletas de ellas? Elabore un algoritmo para obtener la respuesta.</p>
    <input type="button" value="Calcular Costo" onclick="calcularCostoGalletas()">
    `
}

function calcularCostoGalletas() {
    //Declaracion de Variables
    var precioPaquete, cantidadPorPaquete, preciounitario, cantidadDeseada, costoTotal;

    precioPaquete = 3500;
    cantidadPorPaquete = 15;

    //Entrada de Datos
    cantidadDeseada = parseInt(prompt('Porfavor ingrese la cantidad de galletas que desea comprar: '));

    //Proceso de los CALCULOS
    preciounitario = precioPaquete / cantidadPorPaquete;
    costoTotal = cantidadDeseada * preciounitario;

    //Salida de Datos
    document.getElementById('resultado').innerHTML = `
    <div style="border: 2px solid brown; padding: 15px; border-radius: 10px; background-color: #fff9f0;">
        <h3 style="color: #5d4037;">Cálculo de Galletas 🍪</h3>
        <p><strong>Precio por galleta individual:</strong> $${preciounitario.toFixed(2)}</p>
        <p><strong>Cantidad solicitada:</strong> ${cantidadDeseada} galletas</p>
        <hr>
        <h4 style="color: #3e2723;">TOTAL A PAGAR: $${costoTotal.toFixed(2)}</h4>
    </div>
    `;
}

//EJERCICIO #8
function ejer08() {
    document.getElementById('enunciado').innerHTML = `
    <p>Si 15 cuadernos cuestan $75000, cuánto cuestan X cantidad de cuadernos?. Elabore un algoritmo para hallar la respuesta correcta.</p>
    <input type="button" value="Calcular Costo" onclick="calcularPrecioCuaderno()">
    `
}

function calcularPrecioCuaderno() {
    //Declaro las Variables
    var cantidadbase, preciobase, cantidadsolicitud, unidadcuadernos, totalcuadernos;

    //Datos Conocidos
    cantidadbase = 15;
    preciobase = 75000;

    //Entrada de Datos
    cantidadsolicitud = parseInt(prompt('Digite cuantas unidades quiere comprar'));

    //Proceso Calculos
    unidadcuadernos = preciobase / cantidadbase;

    //Hallar el total de las unidades a comprar
    totalcuadernos = cantidadsolicitud * unidadcuadernos;

    //Salida de DATOS
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid blue; padding: 15px; border-radius: 10px; background-color: #f0f4ff;">
        <h3 style="color: blue;">Resultado de Compra 📓</h3>
        <p><strong>Cantidad solicitada:</strong> ${unidadcuadernos}</p>
        <hr>
        <h4 style="color: #1a237e;">TOTAL A PAGAR: $${totalcuadernos}</h4>
        </div>
    `;
}

//EJERCICIO #9
function ejer09() {
    document.getElementById('enunciado').innerHTML = `
    <p>Programa que cuenta de 1 a 200 (divisibles por 6) y luego de 200 a 20 (divisibles por 8).</p>
    <input type="button" value="Ejecutar Ciclos" onclick="ejecutarCiclos()">
    `;
}

function ejecutarCiclos() {
    //Declaracion de Variables
    var resultadoTexto = '';

    //Primer Ciclo
    resultadoTexto = '<h4>Números del 1 al 200 divisibles por 6: </h4>';

    //Pista: Empezamos en 1 y terminamos en 200 para esto sumamos de 1 en 1
    for (var i = 1; i <= 200; i++) {
        //Condicion es divisible po 6
        if (i % 6 == 0) {
            resultadoTexto += i + ' - ';
        }
    }

    resultadoTexto += '<hr>';

    //Segundo Ciclo de 200 a 20
    resultadoTexto += '<h4>Números del 200 al 20 divisibles por 8: </h4>';

    //Pista: Empezamos en 200, terminamos en 20, restamos de 1 en 1
    //Nota: La condicion debe ser que i sea MAYOR o IGUAL al limite final
    for (var j = 200; j >= 20; j--) {
        //Condicion es divisible por 8
        if (j % 8 == 0) {
            resultadoTexto += j + ' - ';
        }
    }

    //Salida de DATOS
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid purple; padding: 15px; border-radius: 10px; background-color: #f5f0f9; max-height: 400px; overflow-y: auto;">
            <h3 style="color: purple;">Resultados de los Bucles</h3>
            ${resultadoTexto}
        </div>
    `;
}

//EJERCICIO #10
function ejer10() {
    document.getElementById('enunciado').innerHTML = `
    <p>Calcular la edad de dos personas (dia, mes, año por separado) y determinar quien es el mayor.</p>
    <input type="button" value="Empezar Proceso" onclick="compararEdades()">
    `;
}

function compararEdades() {
    //VARIABLES PARA LA FECHA ACTUAL
    var diaAct = 2, mesAct = 3, anoAct = 2026;

    //VARIABLES PARA LA PERSONA #1
    var nom1, d1, m1, a1, edad1;

    //VARIABLES PARA LA PERSONA #2
    var nom2, d2, m2, a2, edad2;

    //CAPTURAS DE DATOS DE LA PERSONA #1
    nom1 = prompt('Nombre de la primera persona: ');
    d1 = parseInt(prompt('Dia de nacimiento de ' + nom1 + ':'));
    m1 = parseInt(prompt('Mes de nacimiento de ' + nom1 + ':'));
    a1 = parseInt(prompt('Año de nacimiento de ' + nom1 + ':'));

    //CAPTURAS DE DATOS DE LA PERSONA #2
    nom2 = prompt('Nombre de la segunda persona: ');
    d2 = parseInt(prompt('Dia de nacimiento de ' + nom2 + ':'));
    m2 = parseInt(prompt('Mes de nacimiento de ' + nom2 + ':'));
    a2 = parseInt(prompt('Año de nacimiento de ' + nom2 + ':'));

    //LOGICA DEL CALCULO DE LA EDAD APROXIMADA
    edad1 = anoAct - a1;
    edad2 = anoAct - a2;

    //COMPARACION
    var mensajeMayor = '';

    if (edad1 > edad2) {
        mensajeMayor = nom1 + ' es mayor que ' + nom2 + '.';
    } else if (edad2 > edad1) {
        mensajeMayor = nom2 + ' es mayor que ' + nom1 + '.';
    } else {
        mensajeMayor = 'Ambos tienen la misma edad.';
    }

    //SALIDA DE DATOS
    document.getElementById('resultado').innerHTML = `
    <div style="border: 2px solid green; padding: 15px; border-radius: 10px;">
        <h3>Comparación de Edades</h3>
        <p>${nom1} tiene ${edad1} años.</p>
        <p>${nom2} tiene ${edad2} años.</p>
        <hr>
        <p><strong>Resultado:</strong> ${mensajeMayor}</p>
    </div>
    `
}

//EJERCICIO #11
function ejer11() {
    document.getElementById('enunciado').innerHTML = `
    <p>Calcular descuentos de salud y pensión (4% cada uno) solo si el salario es menor o igual a $1.200.000.</p>
    <input type="button" value="Calcular Nómina" onclick="calcularNomina()">
    `;
}

function calcularNomina() {
    //Declaracion de VARIABLES
    var salarioBruto, descSalud, descPension, salarioNeto;
    var limite = 1200000;

    //Entrada de DATOS
    salarioBruto = parseFloat(prompt('Ingrese el SALARIO basico del empleado: '));

    //PROCESO (LOGICA)
    if (salarioBruto <= limite) {
        descSalud = salarioBruto * 0.04;
        descPension = salarioBruto * 0.04;
    }
    else {
        descSalud = 0;
        descPension = 0;
    }

    //CALCULAMOS EL SALARIO FINAL
    salarioNeto = salarioBruto - (descSalud + descPension);

    //SALIDA DE DATOS
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid navy; padding: 15px; border-radius: 10px; background-color: #f0f4f8;">
            <h3 style="color: navy;">Resumen de Nómina</h3>
            <p><strong>Salario Bruto:</strong> $${salarioBruto.toLocaleString()}</p>
            <hr>
            <p>Descuento Salud (4%): $${descSalud.toLocaleString()}</p>
            <p>Descuento Pensión (4%): $${descPension.toLocaleString()}</p>
            <h4 style="color: darkgreen;">SALARIO NETO: $${salarioNeto.toLocaleString()}</h4>
        </div>
    `;
}

//EJERCICIO #12
function ejer12() {
    document.getElementById('enunciado').innerHTML = `
    <p>Calcula el total ganado dividiendo el salario mensual por 30 dias y multiplicandolo por los dias laborados.</p>
    <input type="button" value="Calcular Pago" onclick="calcularSueldoDias()">
    `;
}

function calcularSueldoDias() {
    // Declaracion de Variables
    var sueldoMensual, valorDia, diasTrabajados, pagoTotal;

    // Entrada de Datos
    sueldoMensual = parseFloat(prompt("Ingrese el SALARIO mensual base:"));
    diasTrabajados = parseInt(prompt("¿Cuantos dias trabajo en el mes?"));

    //PROCESO
    valorDia = sueldoMensual / 30;
    pagoTotal = diasTrabajados * valorDia;

    //Salida de Datos
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid teal; padding: 15px; border-radius: 10px; background-color: #f0fdfa;">
            <h3 style="color: teal;">Liquidación de Días Trabajados</h3>
            <p><strong>Salario Base:</strong> $${sueldoMensual.toLocaleString()}</p>
            <p><strong>Días Laborados:</strong> ${diasTrabajados} días</p>
            <hr>
            <p>Valor por día: $${valorDia.toFixed(2)}</p>
            <h4 style="color: #0d9488;">TOTAL A PAGAR: $${pagoTotal.toLocaleString()}</h4>
        </div>
    `;
}

//EJERCICIO #13
function ejer13() {
    document.getElementById('enunciado').innerHTML = `
    <p>Contar hasta 1500 e imprimir los números divisibles por 4 y 5, indicando si son pares o impares.</p>
    <input type="button" value="Ejecutar Proceso" onclick="ejecutarCicloWhile()">
    `;
}

function ejecutarCicloWhile() {
    // 1. DECLARACIÓN DE VARIABLES
    var a = 1; // Empezamos en 1 (nuestro contador)
    var resultadoTexto = "";
    var tipoParidad = "";

    // 2. PROCESO (Ciclo Mientras)
    // Mientras 'a' sea menor o igual a 1500, el código se repetirá
    while (a <= 1500) {
        
        // Condición: El número debe ser divisible por 4 Y por 5
        // El operador && significa que AMBAS deben ser ciertas
        if (a % 4 == 0 && a % 5 == 0) {
            
            // Lógica interna: ¿Es par o impar?
            if (a % 2 == 0) {
                tipoParidad = "<span style='color: blue;'>[PAR]</span>";
            } else {
                tipoParidad = "<span style='color: red;'>[IMPAR]</span>";
            }

            // Guardamos el número encontrado en nuestra lista
            resultadoTexto += "Número " + a + " " + tipoParidad + "<br>";
        }

        // Incrementamos 'a' en 1 en cada vuelta para que eventualmente llegue a 1501 y el ciclo pare
        a++; 
    }

    // 3. SALIDA DE DATOS
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid #34495e; padding: 15px; border-radius: 10px; background-color: #f4f6f7; max-height: 400px; overflow-y: auto;">
            <h3 style="color: #2c3e50;">Números encontrados (Divisibles por 4 y 5)</h3>
            ${resultadoTexto}
        </div>
    `;
}


//EJERCICIO #14
function ejer14() {
    document.getElementById('enunciado').innerHTML = `
    <p>Algoritmo que pide 10 números y suma solo aquellos que sean múltiplos de 3.</p>
    <input type="button" value="Empezar Suma" onclick="sumarMultiplosTres()">
    `;
}

function sumarMultiplosTres() {
    //Declaracion de Variables
    var numeroIngresado;
    var sumaTotal = 0 //Esta es la muestra

    //Proceso (Ciclo para repetir las 10 veces)
    for (var i = 1; i <= 10; i++) {

        //Pedimos el numero al usuario
        numeroIngresado = parseInt(prompt('Ingrese el número #' + i + ':'));

        //Logica de filtro (Multiplos de 3)
        if (numeroIngresado % 3 == 0) {
            //Acumulador
            sumaTotal = sumaTotal + numeroIngresado;
        }
    }

    //Salida de datos
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid #e74c3c; padding: 15px; border-radius: 10px; background-color: #fdf2f2;">
            <h3 style="color: #c0392b;">Resultado de la Suma</h3>
            <p>Se analizaron 10 números.</p>
            <hr>
            <h4 style="color: #27ae60;">La suma de los múltiplos de 3 es: ${sumaTotal}</h4>
        </div>
    `;
}


//EJERCICIO #15
function ejer15() {
    document.getElementById('enunciado').innerHTML = `
    <p>Mostrar las 30 primeras potencias de 3 (3^1, 3^2...) y la suma total de ellas.</p>
    <input type="button" value="Calcular Potencias" onclick="calcularPotenciasTres()">
    `;
}

function calcularPotenciasTres() {
    //Declaracion de variables 
    var potenciaActual;
    var sumaPotencias = 0;
    var resultadoTexto = "";

    //Proceso (Ciclo para las 30 Potencias)
    for (var i = 1; i <= 30; i++) {

        //Vamos a usar Math.pow(base, exponente)
        potenciaActual = Math.pow(3, i);

        //Acumulamos en nuestra alcancia
        sumaPotencias = sumaPotencias + potenciaActual;

        //Vamos armando el texto para montar
        resultadoTexto += "3<sup>" + i + "</sup> = " + potenciaActual.toLocaleString() + "<br>";
    }

    //Salida de Datos
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid #2980b9; padding: 15px; border-radius: 10px; background-color: #ebf5fb; max-height: 400px; overflow-y: auto;">
            <h3 style="color: #2980b9;">Las 30 primeras potencias de 3</h3>
            ${resultadoTexto}
            <hr>
            <h4 style="color: #27ae60;">SUMA TOTAL: ${sumaPotencias.toLocaleString()}</h4>
        </div>
    `;
}

//EJERCICIO #16
function ejer16() {
    document.getElementById('enunciado').innerHTML = `
    <p>Calcular el promedio de 5 alumnos (5 notas cada uno) y mostrar solo a los que ganaron (promedio >= 3.0).</p>
    <input type="button" value="Empezar Calificaciones" onclick="calcularPromedios()">
    `;
}

function calcularPromedios() {
    //DECLARACION DE VARIABLES
    var nombre, nota, sumaNotas, promedio;
    var resultadoTexto = "";

    //CICLO DE EXTERIOR CONTROLA A LOS 5 ALUMNOS
    for (var i = 1; i <= 5; i++) {
        nombre = prompt ("Nombre del alumno #" + i + ":");
        sumaNotas = 0;

        //CICLO INTERIOR CONTROLA LAS 5 NOTAS DEL ALUMNO ACTUAL
        for (var j = 1; j <= 5; j++) {
            nota = parseFloat(prompt("Ingrese la nota " + j + " de " + nombre + ":"));
            
            //VAMOS SUMANDO LAS NOTAS DE LOS ALUMNOS
            sumaNotas = sumaNotas + nota;
        }

        //CALCULAMOS EL PROMEDIO DEL ALUMNO ACTUAL DIVIDIENDO POR EL NUMERO DE NOTAS
        promedio = sumaNotas / 5;

        //LOGICA DE FILTRO SOLO LOS QUE GANARAN
        //COMPARAMOS EL PROMEDIO CONTRA LA NOTA MINIMA 3.0
        if (promedio >= 3.0) {
            resultadoTexto += `
            <p style="color: green;">
                <strong>ALUMNO:</strong> ${nombre} <br>
                <strong>PROMEDIO:</strong> ${promedio.toFixed(2)} ✅ GANÓ
            </p><hr>
            `
        }
    }

    //SALIDA DE DATOS
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid #27ae60; padding: 15px; border-radius: 10px; background-color: #f1f9f5; max-height: 400px; overflow-y: auto;">
            <h3 style="color: #27ae60;">Listado de Alumnos Aprobados</h3>
            ${resultadoTexto || "<p>Ningún alumno aprobó con promedio mayor a 3.0.</p>"}
        </div>
    `;
}

//EJERCICIO #17
function ejer17() {
    document.getElementById('enunciado').innerHTML = `
    <p>Diseñar un algoritmo que capture el dividendo y el divisor para calcular el residuo y el cociente.</p>
    <input type="button" value="Calcular División" onclick="calcularDivision()">
    `;
}

function calcularDivision() {
    //DECLARACION DE VARIABLES
    var dividendo, divisor, cociente, residuo;

    //RESIDUO DE DATOS
    dividendo = parseFloat(prompt('Ingrese el DIVIDENDO (numero a dividir):'));
    divisor = parseFloat(prompt('Ingrese el DIVISOR (por cuanto va a dividir): '));

    //VALIDACION BASICA: No se puede dividir por cero
    if (divisor == 0) {
        document.getElementById('resultado').innerHTML = "<p style='color:red;'>Error: No se puede dividir por cero.</p>";
        return;
    }

    //PROCESO CALCULOS

    //El residuo % nos dice cuanto "sobro"
    residuo = dividendo % divisor;

    //El cociente entero nos dice cuantas veces cabe "EXACTAMENTE"
    //Usamos Math.floor para quitar los decimales de la division
    cociente = Math.floor(dividiendo / divisor);

    //SALIDA DE DATOS
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid #e67e22; padding: 15px; border-radius: 10px; background-color: #fef5e7;">
            <h3 style="color: #e67e22;">Resultado de la Operación</h3>
            <p><strong>Dividendo:</strong> ${dividendo}</p>
            <p><strong>Divisor:</strong> ${divisor}</p>
            <hr>
            <p><strong>Cociente (Entero):</strong> ${cociente}</p>
            <p><strong>Residuo (Sobra):</strong> ${residuo}</p>
            <p style="font-size: 0.9em; color: #7f8c8d;">
                <em>Explicación: El ${divisor} cabe ${cociente} veces en el ${dividendo} y sobran ${residuo}.</em>
            </p>
        </div>
    `;
}

//EJERCICIO #18
function ejer18() {
    document.getElementById('enunciado').innerHTML = `
    <p>Diseñar un algoritmo que capture dos números en las variables A y B, e intercambie sus valores.</p>
    <input type="button" value="Intercambiar Valores" onclick="intercambiarVariables()">
    `;
}

function intercambiarVariables() {
    //DECLARACION DE VARIABLES
    var a, b, temporal;

    //ENTRADA DE DATOS
    a = parseInt(prompt("Ingrese el valor para la variable A:"));
    b = parseInt(prompt("Ingrese el valor para la variable B:"));

    var valorOriginalA = a;
    var valorOriginalB = b;

    //PROCESO (Logica del Intercambio)
    temporal = a;
    a = b;
    b = temporal;

    //SALIDA DE DATOS

    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid #8e44ad; padding: 15px; border-radius: 10px; background-color: #f4ecf7;">
            <h3 style="color: #8e44ad;">Intercambio de Variables</h3>
            <div style="display: flex; justify-content: space-around; text-align: center;">
                <div>
                    <p><strong>Antes</strong></p>
                    <p>A = ${valorOriginalA}</p>
                    <p>B = ${valorOriginalB}</p>
                </div>
                <div style="font-size: 2em; align-self: center;"> ➡️ </div>
                <div>
                    <p><strong>Después</strong></p>
                    <p>A = ${a}</p>
                    <p>B = ${b}</p>
                </div>
            </div>
            <hr>
            <p style="font-size: 0.9em; color: #7f8c8d; text-align: center;">
                <em>Lógica utilizada: Se usó una variable temporal para realizar el movimiento tipo "Swap".</em>
            </p>
        </div>
    `;
}

//EJERCICIO #19
function ejer19() {
    document.getElementById('enunciado').innerHTML = `
    <p>Diseñar un algoritmo que capture un valor inicial y un valor final para calcular el valor central entre ellos.</p>
    <input type="button" value="Calcular Punto Medio" onclick="calcularPuntoMedio()">
    `;
}

function calcularPuntoMedio() {
    //DECLARACION DE VARIABLES
    var valorInicial, valorFinal, valorCentral;

    //ENTRADA DE DATOS
    valorInicial = parseFloat(prompt("Ingrese el valor inicial:"));
    valorFinal = parseFloat(prompt("Ingrse el valor final:"));

    //PROCESO
    valorCentral = (valorInicial + valorFinal) / 2;

    //SALIDA DE DATOS
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid #16a085; padding: 15px; border-radius: 10px; background-color: #e8f8f5;">
            <h3 style="color: #16a085;">Taller #19: Cálculo de Punto Medio</h3>
            <p><strong>Rango definido:</strong> Desde ${valorInicial} hasta ${valorFinal}</p>
            <hr>
            <h4 style="color: #0e6251;">EL VALOR CENTRAL ES: ${valorCentral}</h4>
            
            <!-- Representación visual del punto medio -->
            <div style="width: 100%; background: #bdc3c7; height: 10px; position: relative; margin-top: 30px; border-radius: 5px;">
                <div style="position: absolute; left: 0; top: -20px; font-size: 0.8em;">${valorInicial}</div>
                <div style="position: absolute; left: 50%; top: -35px; transform: translateX(-50%); color: #e74c3c; font-weight: bold; text-align: center;">
                    ▼ <br> ${valorCentral}
                </div>
                <div style="position: absolute; right: 0; top: -20px; font-size: 0.8em;">${valorFinal}</div>
            </div>
        </div>
    `;
}

//EJERCICIO #20
function ejer20() {
    document.getElementById('enunciado').innerHTML = `
    <p>Calcular independientemente la suma de los números pares e impares comprendidos entre 1 y 50.</p>
    <input type="button" value="Calcular Sumas" onclick="calcularSumasParesImpares()">
    `;
}

function calcularSumasParesImpares() {
    //DECLARACIÓN DE VARIABLES
    // Empezamos ambas bolsas en 0 porque aún no hemos contado nada
    var sumaPares = 0;
    var sumaImpares = 0;

    //PROCESO (Ciclo del 1 al 50)
    for (var i = 1; i <= 50; i++) {
        
        // ¿Es par? (Si al dividir por 2 el residuo es 0)
        if (i % 2 == 0) {
            // ACUMULADOR PARES: 
            // Sumamos el valor actual de 'i' a lo que ya teníamos en 'sumaPares'
            sumaPares = sumaPares + i;
        } 
        else {
            // ACUMULADOR IMPARES:
            // Si no fue par, sumamos 'i' a la bolsa de 'sumaImpares'
            sumaImpares = sumaImpares + i;
        }
    }

    //SALIDA DE DATOS
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid #2980b9; padding: 15px; border-radius: 10px; background-color: #f0f7fb;">
            <h3 style="color: #2980b9; text-align: center;">Taller #20: Sumas Independientes</h3>
            <p style="text-align: center;">Rango analizado: 1 al 50</p>
            <div style="display: flex; justify-content: space-around; margin-top: 15px;">
                <div style="text-align: center; background: #d6eaf8; padding: 15px; border-radius: 8px; width: 45%; border: 1px solid #85c1e9;">
                    <h4 style="color: #21618c; margin: 0;">SUMA PARES</h4>
                    <p style="font-size: 1.8em; font-weight: bold; margin: 10px 0;">${sumaPares}</p>
                    <small style="color: #5499c7;">(2+4+6...+50)</small>
                </div>
                <div style="text-align: center; background: #f9ebea; padding: 15px; border-radius: 8px; width: 45%; border: 1px solid #f1948a;">
                    <h4 style="color: #943126; margin: 0;">SUMA IMPARES</h4>
                    <p style="font-size: 1.8em; font-weight: bold; margin: 10px 0;">${sumaImpares}</p>
                    <small style="color: #cd6155;">(1+3+5...+49)</small>
                </div>
            </div>
            <hr style="margin: 20px 0; border: 0; border-top: 1px solid #bdc3c7;">
            <p style="text-align: center; font-weight: bold; color: #2c3e50;">
                TOTAL GENERAL: ${sumaPares + sumaImpares}
            </p>
        </div>
    `;
}

//EJERCICIO #21
function ejer21() {
    document.getElementById('enunciado').innerHTML = `
    <p>Diseñar un algoritmo que permita ingresar 20 números positivos y calcule su promedio final.</p>
    <input type="button" value="Calcular Promedio" onclick="calcularPromedioVeinte()">
    `;
}

function calcularPromedioVeinte() {
    //DECLARACIÓN DE VARIABLES
    var numero, promedio;
    var sumaTotal = 0; // Acumulador para la suma de los números
    var cantidadNumeros = 20; // Constante del ejercicio

    //PROCESO (Ciclo para capturar los 20 números)
    for (var i = 1; i <= cantidadNumeros; i++) {
        numero = parseFloat(prompt("Ingrese el número positivo #" + i + ":"));

        // Validación: Solo sumamos si el número es positivo
        if (numero > 0) {
            sumaTotal = sumaTotal + numero;
        } else {
            // Si el usuario ingresa un número negativo, restamos 1 al índice 
            // para que la vuelta se repita y no se pierda el cupo de los 20
            alert("Error: Por favor ingrese solo números positivos.");
            i--; 
        }
    }

    //CÁLCULO DEL PROMEDIO
    // El promedio es la suma total dividida por la cantidad de elementos
    promedio = sumaTotal / cantidadNumeros;

    // 4. SALIDA DE DATOS
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid #f39c12; padding: 15px; border-radius: 10px; background-color: #fef9e7;">
            <h3 style="color: #d35400;">Taller #21: Promedio de Números</h3>
            <p><strong>Total de números procesados:</strong> ${cantidadNumeros}</p>
            <p><strong>Suma total acumulada:</strong> ${sumaTotal.toFixed(2)}</p>
            <hr>
            <h4 style="color: #e67e22;">EL PROMEDIO FINAL ES: ${promedio.toFixed(2)}</h4>
        </div>
    `;
}

//EJERCICIO #22
function ejer22() {
    document.getElementById('enunciado').innerHTML = `
    <p>Diseñar un algoritmo que calcule los 5 primeros números impares que preceden a un número N ingresado.</p>
    <input type="button" value="Calcular Precedentes" onclick="calcularImparesPrecedentes()">
    `;
}

function calcularImparesPrecedentes() {
    //DECLARACIÓN DE VARIABLES
    var n, i;
    var contadorImpares = 0;
    var resultadoTexto = "";

    //ENTRADA DE DATOS
    n = parseInt(prompt("Ingrese el número de referencia (N):"));

    // Validamos que se haya ingresado un número
    if (isNaN(n)) {
        alert("Por favor, ingrese un número válido.");
        return;
    }

    // 3. PROCESO (Ciclo hacia atrás desde N-1)
    // Empezamos en n-1 porque buscamos los que están ANTES de N
    i = n - 1;

    while (contadorImpares < 5) {
        // Verificamos si el número actual es impar
        if (i % 2 !== 0) {
            resultadoTexto += "<li>Número impar: " + i + "</li>";
            contadorImpares++; // Encontramos uno, incrementamos el contador
        }
        
        // Seguimos bajando al siguiente número
        i--;

        // Seguridad: Evitar ciclos infinitos si N es muy pequeño
        if (i < -1000) break; 
    }

    // 4. SALIDA DE DATOS
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid #8e44ad; padding: 15px; border-radius: 10px; background-color: #f4ecf7;">
            <h3 style="color: #8e44ad;">Taller #22: Impares antes de ${n}</h3>
            <p>Los 5 números impares que preceden a su número son:</p>
            <ul style="font-size: 1.2em; color: #2c3e50;">
                ${resultadoTexto}
            </ul>
            <hr>
            <p style="font-size: 0.9em; color: #7f8c8d;">
                <em>Nota: Se realizó un recorrido descendente validando la paridad.</em>
            </p>
        </div>
    `;
}

//EJERCICIO #23
function ejer23() {
    document.getElementById('enunciado').innerHTML = `
    <p>Programa que muestra los 5 primeros números impares a partir de 10 e indica cuáles son múltiplos de 3.</p>
    <input type="button" value="Analizar Números" onclick="analizarImparesDesdeDiez()">
    `;
}

function analizarImparesDesdeDiez() {
    //DECLARACIÓN DE VARIABLES
    var i = 10; // Punto de inicio fijo
    var contadorImpares = 0;
    var resultadoTexto = "";
    var esMultiploDeTres = "";

    //PROCESO (Ciclo hasta encontrar 5 impares)
    while (contadorImpares < 5) {
        
        // Verificamos si el número actual es impar
        if (i % 2 !== 0) {
            
            // Lógica secundaria: ¿Es múltiplo de 3?
            if (i % 3 == 0) {
                esMultiploDeTres = "<b style='color: green;'>- Es múltiplo de 3 ✅</b>";
            } else {
                esMultiploDeTres = "<b style='color: red;'>- No es múltiplo de 3 ❌</b>";
            }

            resultadoTexto += `<li>Número ${i} ${esMultiploDeTres}</li>`;
            
            // Incrementamos el contador de impares encontrados
            contadorImpares++;
        }

        // Avanzamos al siguiente número en cada vuelta
        i++;
    }

    //SALIDA DE DATOS
    document.getElementById('resultado').innerHTML = `
        <div style="border: 2px solid #d35400; padding: 15px; border-radius: 10px; background-color: #fef5e7;">
            <h3 style="color: #d35400;">Taller #23: Análisis desde el número 10</h3>
            <p>Se buscaron los primeros 5 impares y su divisibilidad por 3:</p>
            <ul style="line-height: 1.8; font-family: sans-serif;">
                ${resultadoTexto}
            </ul>
            <hr>
            <p style="font-size: 0.85em; color: #7f8c8d;">
                <em>Nota: Los números impares encontrados fueron 11, 13, 15, 17 y 19.</em>
            </p>
        </div>
    `;
}