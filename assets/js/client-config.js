/* ==========================================================================
   Configuration de la pharmacie cliente  —  le SEUL fichier à modifier
   pour personnaliser le site d'une autre pharmacie.
   Le logo « Pôle Santé » reste affiché pour tous les clients (non configurable).
   Un champ laissé vide ("" ou []) est simplement masqué sur le site.
   ========================================================================== */
window.POLE_SANTE_CLIENT = {
  name:    "Pharmacie du Marigot",
  city:    "Le Marigot, Martinique",
  pharmacist: "Sébastien Narèce",   // pharmacien titulaire
  logo:    "assets/img/logo-client.png",
  logoAlt: "Pharmacie du Marigot",
  photo:   "assets/img/accueil-patients.jpg",
  photoAlt:"Le pharmacien échange avec une patiente devant l'entrée de la Pharmacie du Marigot",

  /* Coordonnées affichées aux patients */
  phone:   "05 96 53 51 15",
  email:   "pharmaciedumarigot@gmail.com",
  address: "68 Rue Principale, 97225 Le Marigot",
  hours:   [],          // ex. ["Lundi au vendredi : 8h – 18h", "Samedi : 8h – 13h"]
  contactUrl: "https://pharmacie-marigot.mesoigner.fr/contact",   // formulaire de contact en ligne
  rdvUrl:  "",          // lien de prise de rendez-vous en ligne, si la pharmacie en a un

  /* Couleur des boutons (hex). Laisser vide pour la couleur par défaut. */
  accent:  ""
};
