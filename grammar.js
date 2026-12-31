module.exports = grammar({
  name: 'forja',

  extras: $ => [/\s+/, $.line_comment, $.block_comment],

  word: $ => $.identifier,

  rules: {
    source_file: $ => repeat($._token),

    _token: $ => choice(
      $.string,
      $.number,
      $.boolean,
      $.keyword,
      $.type,
      $.builtin,
      $.identifier,
      $.operator,
      $.punctuation,
    ),

    line_comment: $ => token(choice(seq('//', /.*/), seq('#', /.*/))),
    block_comment: $ => token(seq('/*', /[^*]*\*+([^/*][^*]*\*+)*/, '/')),

    string: $ => choice(
      token(seq('"', /([^"\\]|\\.)*/, '"')),
      token(seq("'", /([^'\\]|\\.)*/, "'")),
    ),

    number: $ => /\d+(\.\d+)?/,

    boolean: $ => choice('verdadero', 'falso', 'nulo'),

    keyword: $ => choice(
      'importar', 'variable', 'var', 'constante', 'const', 'mut', 'si', 'sino',
      'o', 'mientras', 'para', 'repetir', 'romper', 'continuar', 'funcion', 'fun',
      'retornar', 'clase', 'constructor', 'nuevo', 'prestado', 'tipo', 'coincidir',
      'caso', 'externo', 'externa', 'hilo', 'canal', 'enviar', 'recibir', 'unir',
      'rasgo', 'implementa', 'donde', 'seleccionar', 'tiempo', 'otro', 'cuando',
      'requiere', 'asegura', 'siempre', 'resultado', 'anterior', 'este', 'asincrona',
      'y', 'no', 'BD',
    ),

    type: $ => choice(
      'Entero', 'Decimal', 'Texto', 'Booleano', 'Nulo', 'Exacto', 'Arreglo',
      'Mapa', 'Resultado', 'Opcion', 'Funcion', 'CanalEmisor', 'CanalReceptor',
      'Tarea', 'Ok', 'Error', 'Alguno', 'Ninguno',
    ),

    builtin: $ => choice(
      'escribir', 'leer', 'asegurar', 'longitud', 'aleatorio', 'redondear',
      'potencia', 'raiz', 'maximo', 'minimo', 'concatenar', 'insertar', 'eliminar',
      'contiene', 'claves', 'valores', 'a_caracter', 'a_texto', 'a_entero',
      'a_decimal', 'es_entero', 'es_texto', 'es_decimal', 'es_booleano', 'es_lista',
      'es_mapa', 'es_nulo', 'es_arreglo', 'tiempo_actual', 'abrir_archivo',
      'leer_archivo', 'escribir_archivo', 'crear_directorio', 'existe_archivo',
    ),

    identifier: $ => /[a-zA-Z_][a-zA-Z0-9_]*/,

    operator: $ => token(choice(
      '->', '=>', '==', '!=', '>=', '<=', '&&', '||', '+=', '-=', '*=', '/=', '%=',
      '++', '--', '+', '-', '*', '/', '%', '=', '<', '>', '!', '&', '|', ':',
    )),

    punctuation: $ => /[{}()\[\];,.;?@]/,
  },
});
