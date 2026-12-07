# Visual Design Contract

El diseño de esta demo es el sitio corporativo existente de Corporativo ARK
Evoluciona y debe preservarse.

- **Product mode:** persuade
- **Audiencia:** clientes industriales y corporativos que buscan mantenimiento,
  construcción y servicios especializados.
- **Visual world:** industrial corporativo sobrio; confianza, operación y
  compromiso.
- **Paleta:** azul marino `#011C40`, azul acero `#1C4259`, verde petróleo
  `#68898C`, gris claro `#F2F2F2`, negro `#0D0D0D`.
- **Tipografía:** Montserrat para titulares y etiquetas; Poppins para cuerpo.
  Fuentes auto-hospedadas, sin peticiones externas.
- **Composición:** cabecera fija de dos niveles, hero a pantalla completa con
  vídeo local, bandas alternas claras/oscuras, tarjetas de servicios con
  bordes finos y formulario de contacto en dos columnas.
- **Shape language:** ángulos rectos, líneas finas, sin radios grandes salvo el
  botón flotante de chat.
- **Anti-referencias:** plantillas SaaS genéricas, gradientes de marketing,
  tarjetas muy redondeadas y copia de relleno.

La hoja `src/site.css` es la fuente de verdad visual. `src/demo.css` solo añade
el reset necesario y los avisos de confirmación de la demo.
