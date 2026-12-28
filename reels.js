// Redes sociales de Propzen. Edita solo este archivo para cambiar el carrusel de reels.
// La sección "Míranos en acción" aparece sola cuando hay al menos un reel.
//
// Cada reel lleva:
//   titulo:    frase corta que se lee bajo el video
//   portada:   imagen vertical (9:16) dentro de assets/reels/
//   fragmento: clip corto y sin sonido (.mp4) que se ve al llegar a la tarjeta (opcional)
//   enlace:    dirección del reel en Instagram: al tocar la tarjeta se abre ahí, completo y con sonido
//   video:     reel completo (.mp4) para verlo sin salir de la página (opcional; reemplaza a la apertura en Instagram)
window.PROPZEN_REDES = {
  instagram: 'https://www.instagram.com/propzen.cl/',
  reels: [
    { titulo: 'La construcción ya fue difícil. Que vender no lo sea', portada: 'assets/reels/reel-1.jpg', fragmento: 'assets/reels/fragmento-1.mp4', enlace: 'https://www.instagram.com/reel/DeNZTsQJ9J1/' },
    { titulo: 'Sube las fotos y Propzen arma la publicidad', portada: 'assets/reels/reel-2.jpg', fragmento: 'assets/reels/fragmento-2.mp4', enlace: 'https://www.instagram.com/reel/DeM0lWWhVXp/' },
    { titulo: 'Vendes casas, pero no estás en la tuya', portada: 'assets/reels/reel-3.jpg', fragmento: 'assets/reels/fragmento-3.mp4', enlace: 'https://www.instagram.com/reel/DeMu1Jztejn/' },
    { titulo: 'Propzen responde y tú vuelves a la mesa', portada: 'assets/reels/reel-4.jpg', fragmento: 'assets/reels/fragmento-4.mp4', enlace: 'https://www.instagram.com/reel/DeMtPYYgrEh/' },
    { titulo: 'Tu trabajo no tiene por qué quitarte la cena', portada: 'assets/reels/reel-5.jpg', fragmento: 'assets/reels/fragmento-5.mp4', enlace: 'https://www.instagram.com/reel/DeMprmRhl4z/' },
    { titulo: 'Sabes vender. Lo que te agota es todo lo demás', portada: 'assets/reels/reel-6.jpg', fragmento: 'assets/reels/fragmento-6.mp4', enlace: 'https://www.instagram.com/reel/DeMlO0IuoIF/' },
  ],
};
