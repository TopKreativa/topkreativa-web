# bouclechile.com (sitio boucle-concon en Netlify)

Fuente de lo que está en línea en bouclechile.com. Se publica subiendo estos 3 archivos al sitio `boucle-concon`
(Netlify, deploy por subida). Regla: primero commit y push aquí, después publicar.

- Datos: esquema `boucle` del edificio Spumash (Supabase `eprqklkltrevtrvfhcnt`), desde 2026-12-09.
- Panel admin (/tienda → Admin): entra con correo y contraseña de Supabase Auth; solo escribe quien está en `boucle.admins`.
- Nunca poner llaves de servicio ni contraseñas en estos archivos. La clave publicable (sb_publishable_...) es pública por diseño.
- Pago: función `boucle-pago` del edificio (Mercado Pago con el token de `ladys.configuracion`).
