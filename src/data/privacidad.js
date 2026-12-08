// Contenido del "Aviso de privacidad" (texto legal del cliente, del Word
// Aviso_de_Privacidad.docx del 8 de diciembre de 2026). No cambiar la
// redacción sin que el cliente lo apruebe.
//
// Cambios ya aprobados respecto al Word:
// - Borrado del código técnico: el Word decía "máximo de 24 horas"; se ajustó
//   a como funciona el servidor (se borra en el siguiente envío pasadas 24 h).
// - Firma: "ALE GALLGOS" → "ALE GALLEGOS".
//
// Cómo se escribe cada sección (`bloques`):
//   'texto'                 → párrafo
//   { subtitulo: 'texto' }  → subtítulo pequeño dentro de la sección
//   { lista: ['…', '…'] }   → lista con viñetas
// Los correos que aparezcan en el texto se vuelven enlaces solos.
export const privacidad = {
  titulo: 'Aviso de privacidad',
  actualizacion: 'Última actualización: 8 de diciembre del 2026.',
  intro:
    'En A Bundle of Everything nos importa tu privacidad. Queremos que sepas qué información compartes con nosotros, para qué la utilizamos y cómo la protegemos. Este aviso explica cómo recopilamos, utilizamos, almacenamos y protegemos tus datos personales cuando visitas o participas en nuestra plataforma.',

  secciones: [
    {
      titulo: '1. Responsable del tratamiento de los datos personales',
      bloques: [
        'Alejandra Gallegos, responsable del proyecto A Bundle of Everything, es quien decide sobre el tratamiento de los datos personales recopilados a través del sitio web.',
        'Domicilio: Mineral San Pedro 5323, Colonia Minerales, Chihuahua, Chihuahua, C.P. 31144, México.',
        'Para cualquier duda, aclaración o solicitud relacionada con el tratamiento de tus datos personales, puedes contactarnos en:',
        'Correo electrónico: hola@abundleofeverything.com',
        'Sitio web: www.abundleofeverything.com',
      ],
    },
    {
      titulo: '2. Datos personales que recopilamos',
      bloques: [
        'A través de A Bundle of Everything podemos recopilar los siguientes datos:',
        { subtitulo: 'Datos de identificación' },
        { lista: ['Nombre o apodo que elijas para identificar tus colecciones.'] },
        { subtitulo: 'Información compartida en la plataforma' },
        {
          lista: [
            'Respuestas a las preguntas de las colecciones, incluyendo libros, música, películas, lugares, experiencias, preferencias y otros favoritos.',
            'Comentarios, descripciones o textos que decidas agregar voluntariamente.',
            'Enlaces que quieras compartir junto con tus respuestas.',
          ],
        },
        { subtitulo: 'Datos de contacto' },
        {
          lista: [
            'Dirección de correo electrónico, cuando decidas proporcionarla voluntariamente para recibir notificaciones sobre nuevas respuestas en una colección.',
          ],
        },
        { subtitulo: 'Datos técnicos temporales' },
        {
          lista: [
            'Un código técnico cifrado asociado a la conexión desde la que se realiza un envío, utilizado únicamente para contabilizar los envíos realizados desde una misma conexión. Este código se elimina automáticamente una vez transcurridas 24 horas, cuando la plataforma recibe el siguiente envío.',
          ],
        },
        'La base de datos de la plataforma no almacena la dirección IP como parte de la información de las colecciones. No solicitamos intencionalmente datos personales sensibles. Te recomendamos evitar incluir información relacionada con aspectos íntimos de tu vida o datos personales de terceras personas en las respuestas que publiques.',
      ],
    },
    {
      titulo: '3. Finalidades del tratamiento',
      bloques: [
        'Los datos personales recopilados se utilizan para las siguientes finalidades principales:',
        {
          lista: [
            'Identificar las colecciones mediante el nombre o apodo que elijas.',
            'Recopilar, almacenar y publicar las respuestas que decidas compartir.',
            'Permitir que otras personas consulten tus colecciones y descubran tus recomendaciones.',
            'Facilitar el funcionamiento de los formularios y el control de los envíos realizados desde una misma conexión.',
            'Enviar notificaciones por correo electrónico cuando otras personas hayan compartido nuevas respuestas en la misma colección que te interesa consultar.',
          ],
        },
        'El correo electrónico es voluntario y se utiliza exclusivamente para esta última finalidad. Las notificaciones se envían manualmente por la responsable del proyecto. No utilizamos tu correo para publicidad, promociones, newsletters ni comunicaciones comerciales.',
        'La publicación de una colección se realiza cuando decides enviar voluntariamente el formulario y aceptas que el contenido indicado sea visible públicamente.',
      ],
    },
    {
      titulo: '4. Publicación de la información',
      bloques: [
        'A Bundle of Everything es un espacio para compartir colecciones y descubrir las respuestas de otras personas. Cuando decides publicar una colección, tu nombre o apodo, así como las respuestas, comentarios y enlaces que hayas decidido compartir, podrán ser consultados públicamente por cualquier persona que visite el sitio web.',
        'La dirección de correo electrónico que proporciones para recibir notificaciones no se publica ni es visible para otras personas participantes.',
        'Al compartir información en la plataforma, te recomendamos publicar únicamente contenido que estés de acuerdo en hacer público.',
      ],
    },
    {
      titulo: '5. Almacenamiento y acceso a la información',
      bloques: [
        'La información recopilada se almacena en una base de datos alojada en los servidores de Hostinger, proveedor de servicios de alojamiento web.',
        'El acceso administrativo a esta información está limitado a Alejandra Gallegos y al desarrollador autorizado de la plataforma, quien puede acceder a ella cuando sea necesario para realizar actividades de desarrollo, mantenimiento y soporte técnico, sujeto a obligaciones de confidencialidad.',
        'Hostinger presta el servicio de alojamiento de la información. Debido a que opera una infraestructura internacional, los datos pueden almacenarse o procesarse en centros de datos ubicados fuera de México. La ubicación específica depende del centro de datos asignado al servicio de alojamiento. Hostinger puede recurrir a proveedores auxiliares para prestar sus servicios, conforme a las condiciones aplicables a su servicio y tratamiento de datos.',
        'Se adoptan medidas de seguridad técnicas y administrativas razonables para proteger la información contra el acceso, uso, alteración o divulgación no autorizados.',
      ],
    },
    {
      titulo: '6. Cookies y herramientas de seguimiento',
      bloques: [
        'De acuerdo con la configuración actual de la plataforma, A Bundle of Everything no utiliza cookies ni herramientas de analítica web o seguimiento publicitario. Para limitar y contabilizar los envíos realizados desde una misma conexión, se utiliza el código técnico temporal descrito en la sección 2, el cual se elimina automáticamente una vez transcurridas 24 horas, cuando la plataforma recibe el siguiente envío.',
      ],
    },
    {
      titulo: '7. Conservación de los datos personales',
      bloques: [
        'Las respuestas y colecciones publicadas se conservarán mientras permanezcan disponibles en la plataforma o hasta que solicites su eliminación, salvo que exista alguna obligación legal que requiera conservar determinada información.',
        'Los correos electrónicos proporcionados para recibir notificaciones se conservarán mientras sean necesarios para cumplir con esa finalidad o hasta que solicites dejar de recibirlas o eliminar tu dirección.',
        'Los códigos técnicos temporales se eliminan automáticamente una vez transcurridas 24 horas, cuando la plataforma recibe el siguiente envío.',
      ],
    },
    {
      titulo: '8. Derechos ARCO',
      bloques: [
        'Como titular de tus datos personales, tienes derecho a:',
        {
          lista: [
            'Acceso: conocer qué datos personales tenemos y cómo los utilizamos.',
            'Rectificación: solicitar la corrección de tus datos cuando sean incorrectos o estén incompletos.',
            'Cancelación: solicitar la eliminación de tus datos personales, en los términos previstos por la ley.',
            'Oposición: oponerte al tratamiento de tus datos personales en los casos previstos por la legislación aplicable.',
          ],
        },
        'Para ejercer cualquiera de estos derechos, puedes enviar una solicitud a hola@abundleofeverything.com.',
        'La solicitud deberá incluir tu nombre y un domicilio u otro medio para recibir notificaciones; documentos que acrediten tu identidad y, en su caso, la representación legal; una descripción clara de los datos personales involucrados; el derecho que deseas ejercer o lo que solicitas; y cualquier elemento que facilite localizar la información. Para solicitudes de rectificación, deberás indicar las modificaciones solicitadas y aportar, cuando corresponda, documentación que las sustente.',
        'La determinación se comunicará en un plazo máximo de veinte días hábiles contados desde la recepción de la solicitud. Si resulta procedente, se hará efectiva dentro de los quince días hábiles siguientes a la fecha en que se comunique la respuesta. Estos plazos podrán ampliarse una sola vez por un periodo igual cuando las circunstancias lo justifiquen.',
      ],
    },
    {
      titulo: '9. Revocación del consentimiento y limitación del uso de datos',
      bloques: [
        'Puedes solicitar en cualquier momento que dejemos de utilizar tu correo electrónico para enviarte notificaciones. También puedes solicitar que tu colección o tus respuestas dejen de estar disponibles públicamente y pedir la eliminación de los datos personales correspondientes.',
        'Para realizar cualquiera de estas solicitudes, puedes escribir a hola@abundleofeverything.com. La revocación del consentimiento no tendrá efectos retroactivos y estará sujeta a las disposiciones legales aplicables.',
      ],
    },
    {
      titulo: '10. Cambios al aviso de privacidad',
      bloques: [
        'A Bundle of Everything podrá actualizar este aviso cuando se incorporen nuevas funcionalidades, cambien las finalidades del tratamiento o se realicen modificaciones en la forma de recopilar, utilizar o almacenar información. Cualquier modificación será publicada en esta misma sección del sitio web, indicando la fecha de su última actualización. Te recomendamos consultar periódicamente esta sección para conocer cómo protegemos tu información.',
      ],
    },
  ],

  firma: { nombre: 'ALE GALLEGOS', lema: 'Little Things Worth Sharing.' },
}
