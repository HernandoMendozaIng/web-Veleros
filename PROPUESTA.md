# Propuesta comercial — Hotel Los Veleros

Código fuente en **LaTeX**, listo para compilar en [Overleaf](https://overleaf.com)
o con `pdflatex` local. Usa `geometry`, `xcolor`, `booktabs`, `enumitem`,
`hyperref`, `fontenc`, `tabularx`, `parskip`, `tcolorbox` — todos incluidos
por defecto en Overleaf y en cualquier distribución TeX completa (TeX Live,
MacTeX).

> **Antes de enviarla:** reemplaza `[TU NÚMERO DE WHATSAPP]` por tu celular
> real — es el dato que más importa en el llamado a la acción final.

```bash
pdflatex propuesta.tex   # generar el PDF (correr 2 veces por el índice de color/enlaces)
```

---

```latex
\documentclass[11pt]{article}
\usepackage[a4paper, margin=2.2cm]{geometry}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{xcolor}
\usepackage{booktabs}
\usepackage{tabularx}
\usepackage{enumitem}
\usepackage{hyperref}
\usepackage{parskip}
\usepackage[most]{tcolorbox}

\definecolor{velerosblue}{HTML}{0B4F6C}
\definecolor{velerossand}{HTML}{C97B3D}
\definecolor{velerosgray}{HTML}{4A4A4A}
\definecolor{velerosbg}{HTML}{EFF6F8}
\definecolor{velerosgreen}{HTML}{2E7D5B}

\hypersetup{colorlinks=true, linkcolor=velerosblue, urlcolor=velerosblue}

\newcommand{\seccion}[1]{%
  \vspace{0.7em}
  {\color{velerosblue}\Large\bfseries #1}\\[0.2em]
  {\color{velerossand}\rule{\linewidth}{1pt}}\\[0.4em]
}

\newtcolorbox{callout}[1][]{%
  enhanced, breakable, colback=velerosbg, colframe=velerosblue,
  boxrule=0.5pt, arc=2pt, left=10pt, right=10pt, top=8pt, bottom=8pt, #1
}

\newtcolorbox{ctaBox}[1][]{%
  enhanced, breakable, colback=velerosblue, colframe=velerosblue,
  coltext=white, arc=3pt, left=12pt, right=12pt, top=10pt, bottom=10pt, #1
}

\pagestyle{empty}

\begin{document}

% ================= PORTADA / GANCHO =================
\begin{center}
  {\color{velerosblue}\Huge\bfseries Más reservas directas.}\\[0.15em]
  {\color{velerossand}\Huge\bfseries Menos comisión a las OTA.}\\[0.5em]
  {\Large\color{velerosgray} Una propuesta para el sitio web de Hotel Los Veleros}
\end{center}

\vspace{0.8em}
\noindent
\begin{tabularx}{\linewidth}{@{}lX@{}}
  \textbf{Presentado a:}  & Hotel Los Veleros \\
  \textbf{Presentado por:} & Hernando Mendoza --- Desarrollador Web \\
  \textbf{Fecha:}          & 7 de septiembre de 2026 \\
  \textbf{Válida por:}     & 30 días desde esta fecha \\
\end{tabularx}

\vspace{0.8em}
\begin{callout}
\textbf{\color{velerosblue}Resumen en 60 segundos:}
\begin{itemize}[leftmargin=1.2em, itemsep=2pt, topsep=2pt]
  \item El sitio nuevo \textbf{ya está construido y funcionando} --- no es una
        idea en papel, es código real conectado al motor de reservas que el
        hotel ya usa.
  \item Cada reserva que entra directo por el sitio, en vez de por Booking.com
        o Expedia, le \textbf{ahorra al hotel la comisión de esas plataformas}
        (típicamente 15\,\%--20\,\% del valor de la reserva).
  \item Lo que falta es cargar contenido real del hotel y publicarlo ---
        \textbf{trabajo de días, no de meses}.
  \item Inversión: desde \textbf{\$2.800.000 COP}, con pago flexible en
        cuotas y sin intermediarios de agencia.
\end{itemize}
\end{callout}

\newpage

% ================= 1. EL RETO =================
\seccion{1. El reto que enfrenta el hotel hoy}

Un hotel pequeño como Los Veleros compite todos los días contra cadenas y
contra las plataformas de reserva por la atención del mismo huésped. Tres
cosas le están costando dinero ahora mismo:

\begin{itemize}[leftmargin=1.4em]
  \item \textbf{Comisión a las OTA:} cada reserva que llega por Booking.com,
        Expedia o Airbnb en vez de directo, deja entre 15\,\% y 20\,\% del
        valor de la habitación en manos de esa plataforma, no en la caja del
        hotel.
  \item \textbf{Cero visibilidad de tráfico:} se detectó que el Analytics
        del sitio actual del hotel no está registrando visitas (la petición
        de seguimiento devuelve error). Es decir, hoy nadie sabe cuánta
        gente visita la página, de dónde viene ni qué tan bien convierte.
  \item \textbf{Una primera impresión que no está a la altura del hotel:}
        en un sector donde el huésped decide en minutos comparando fotos y
        reseñas, un sitio desactualizado cuesta reservas antes de que el
        cliente siquiera llame.
\end{itemize}

Un sitio propio, rápido y bien hecho no reemplaza a Booking ni a Expedia
---pero le da al hotel un canal de venta \textbf{sin comisión}, con datos
reales de quién lo visita, y una vitrina que sí representa la calidad del
hotel.

% ================= 2. LA SOLUCIÓN =================
\seccion{2. La solución --- y ya no es una promesa}

A diferencia de una cotización que empieza de cero, esta ya tiene la parte
más riesgosa resuelta y \textbf{funcionando}:

\begin{itemize}[leftmargin=1.4em]
  \item \textbf{Reservas conectadas de verdad:} el visitante elige fechas y
        huéspedes en el sitio del hotel y pasa directo al motor de reservas
        real que Los Veleros ya usa (\texttt{direct-book.com}), con
        inventario y pagos en vivo. Nada de construir una pasarela de pago
        desde cero, con el costo y el riesgo que eso implica.
  \item \textbf{Reseñas reales de Google}, listas para activarse ---
        nunca reseñas inventadas.
  \item \textbf{Encontrable en Google:} cada página está optimizada para
        buscadores, con datos estructurados que le dicen a Google
        exactamente qué es el hotel, dónde queda y qué habitaciones tiene.
  \item \textbf{Se ve bien en el celular}, que es donde el 70\,\%\ o más de
        los huéspedes de hotel buscan y comparan antes de reservar.
  \item Todas las páginas que un huésped espera encontrar: habitaciones,
        galería, ubicación, preguntas frecuentes, políticas --- ya escritas,
        ya maquetadas.
\end{itemize}

\begin{callout}[colframe=velerosgreen]
\textbf{\color{velerosgreen}En corto:} el trabajo grande y el riesgo grande
ya se hicieron. Lo que queda es la parte rápida --- cargar contenido real y
publicar.
\end{callout}

% ================= 3. COMPARATIVO =================
\seccion{3. Por qué esto y no una agencia}

\begin{tabularx}{\linewidth}{@{}Xcc@{}}
\toprule
 & \textbf{Agencia digital} & \textbf{Esta propuesta} \\
\midrule
Tiempo típico de entrega & 2--4 meses & Días, no meses \\
Trato directo con quien programa & Rara vez & Siempre --- hablas conmigo, no con un vendedor \\
Costo típico en Colombia\footnotemark & \$6.000.000 -- \$12.000.000 COP & Desde \$2.800.000 COP \\
Cambios menores después de publicar & Se cobran aparte, con espera & Plan de mantenimiento opcional, sin permanencia \\
Código y control del sitio & A veces atado a la agencia & 100\,\%\ del hotel, con repositorio propio \\
\bottomrule
\end{tabularx}
\footnotetext{Rango aproximado para un sitio a medida con integración de reservas, SEO y páginas legales, cotizado por agencias digitales en Colombia.}

% ================= 4. QUÉ INCLUYE / STACK DE VALOR =================
\newpage
\seccion{4. Qué incluye tu inversión}

\begin{tabularx}{\linewidth}{@{}Xr@{}}
\toprule
\textbf{Entregable} & \textbf{Valor de referencia*} \\
\midrule
Sitio web completo (diseño, desarrollo, integración de reservas ya construida) & \$4.500.000 \\
Activación de reseñas reales de Google + Analytics & \$700.000 \\
Formulario de contacto conectado a correo/WhatsApp real & \$400.000 \\
Puesta en producción: dominio, hosting, publicación & \$500.000 \\
Capacitación al equipo del hotel para pedir cambios simples & \$300.000 \\
Imagen de marca para redes sociales (1200$\times$630) & \$200.000 \\
\midrule
\textbf{Valor total de referencia} & \textbf{\$6.600.000} \\
\textbf{Tu inversión hoy} & \textbf{\$3.400.000} \\
\bottomrule
\end{tabularx}

\footnotesize{*Valor de referencia según tarifas de mercado en Colombia para
cada entregable por separado. Al tomar el paquete completo, el precio baja
frente a contratarlo por partes.}
\normalsize

\vspace{0.6em}
\textbf{Rango de negociación:} \$2.800.000 -- \$4.100.000 COP, según qué
partes del paquete necesite el hotel realmente. Conversemos y lo ajustamos
en la llamada.

\subsection*{Mantenimiento mensual (opcional, sin permanencia mínima)}
\begin{tabularx}{\linewidth}{@{}Xr@{}}
\toprule
\textbf{Plan} & \textbf{Mensualidad} \\
\midrule
Básico --- monitoreo, respaldo y hasta 2 cambios de contenido al mes & \$150.000 \\
Ampliado --- cambios ilimitados de texto/fotos + soporte prioritario & \$250.000 \\
\bottomrule
\end{tabularx}
Cancelable cualquier mes, sin penalidad.

% ================= 5. FORMAS DE PAGO =================
\seccion{5. Formas de pago, pensadas para un negocio como este}

\begin{itemize}[leftmargin=1.4em]
  \item \textbf{50/50:} la mitad para empezar, la mitad contra entrega y
        publicación.
  \item \textbf{3 cuotas:} un tercio al iniciar, un tercio a mitad de
        camino, un tercio al publicar.
  \item \textbf{Cuotas mensuales sin interés:} el total dividido en 3 o 4
        meses iguales.
  \item \textbf{10\,\% de descuento} si se paga de contado al iniciar.
\end{itemize}

Se acepta transferencia, Nequi, Daviplata o efectivo. Recibo por cada pago.

% ================= 6. GARANTÍA =================
\seccion{6. Mi compromiso con el hotel}

\begin{callout}
No se paga el saldo final hasta que el sitio esté publicado y funcionando a
satisfacción del hotel. Si algo no quedó como se acordó, se corrige sin
costo adicional antes de la entrega final. El código y el sitio quedan
100\,\%\ a nombre de Hotel Los Veleros, sin ataduras.
\end{callout}

% ================= 7. POR QUÉ YO =================
\seccion{7. Por qué trabajar conmigo}

Soy Hernando Mendoza, desarrollador web especializado en el mismo stack
moderno que usan las agencias grandes (Next.js, TypeScript, Tailwind CSS),
con formación en Ingeniería de Sistemas. Eso significa tres cosas concretas
para el hotel:

\begin{itemize}[leftmargin=1.4em]
  \item \textbf{Hablas conmigo, siempre} --- no con un gestor de cuenta que
        traduce lo que quieres a un equipo que nunca ves.
  \item \textbf{Tarifa de mercado justa}, sin el costo de oficina y nómina
        de una agencia.
  \item \textbf{Atención dedicada:} trabajo con pocos clientes a la vez a
        propósito, para darle a cada proyecto la atención que merece ---
        este ya la tuvo, por eso está tan avanzado.
\end{itemize}

% ================= 8. SIGUIENTE PASO =================
\seccion{8. Siguiente paso}

No hace falta decidir todo hoy. El siguiente paso es una llamada corta de
15 minutos para ver el sitio funcionando, resolver dudas y ajustar el
precio final entre lo que necesita el hotel y lo que tiene sentido pagar.

\begin{ctaBox}
\centering
{\Large\bfseries Hablemos y véanlo funcionando}\\[0.5em]
{\large Hernando Mendoza}\\[0.2em]
WhatsApp / Celular: \textbf{[TU NÚMERO DE WHATSAPP]}\\
Correo: \href{mailto:hernando.engineer@gmail.com}{hernando.engineer@gmail.com}
\end{ctaBox}

\vspace{1em}
\begin{center}
  {\color{velerosgray}\itshape
  Gracias por darle una oportunidad real a esta propuesta. El sitio ya está
  ahí, funcionando --- solo falta la decisión de publicarlo.}
\end{center}

\end{document}
```
