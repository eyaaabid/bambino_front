<template>
  <div class="landing">
    <!-- Hero Section -->
    <section class="landing-hero">
      <div class="heart-icon">
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 28s-12-7.2-12-15C4 8.4 7.6 5 12 5c2.4 0 4 1.2 4 1.2S17.6 5 20 5c4.4 0 8 3.4 8 8 0 7.8-12 15-12 15z" fill="white"/>
        </svg>
      </div>
      <h1 class="landing-title">Bambino</h1>
      <p class="landing-subtitle">
        Votre compagnon de grossesse connecté. Suivez votre parcours, consultez
        vos rendez-vous et restez en contact avec votre équipe médicale.
      </p>

      <!-- CTA Buttons -->
      <div class="cta-group">
        <NuxtLink to="/maman" class="btn-cta btn-cta-primary">
          <span class="btn-cta-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </span>
          <span class="btn-cta-content">
            <strong>Espace Femme Enceinte</strong>
            <small>Suivez votre grossesse</small>
          </span>
        </NuxtLink>

        <NuxtLink to="/pro/signin" class="btn-cta btn-cta-secondary">
          <span class="btn-cta-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </span>
          <span class="btn-cta-content">
            <strong>Personnel de Santé</strong>
            <small>Accompagnez vos patientes</small>
          </span>
        </NuxtLink>
      </div>
      <p class="landing-pro-hint">
        Personnel de santé sans compte ?
        <NuxtLink to="/pro/signup" class="auth-link">Créer un compte pro</NuxtLink>
      </p>
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon feature-icon--rose">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <h3>Gestion des Rendez-vous</h3>
          <p>Consultez vos rendez-vous passés et futurs, avec tous les détails et résultats d'examens.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon feature-icon--violet">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <h3>Dossier Médical Sécurisé</h3>
          <p>Accédez à votre historique médical complet avec antécédents et examens complémentaires.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon feature-icon--orange">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <h3>Chat Direct</h3>
          <p>Communiquez instantanément avec votre équipe médicale en cas d'alerte ou de questions.</p>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-bar">
      <div class="stat-item">
        <span class="stat-number stat-number--rose">5000+</span>
        <span class="stat-label">Mamans connectées</span>
      </div>
      <div class="stat-item">
        <span class="stat-number stat-number--violet">200+</span>
        <span class="stat-label">Professionnels</span>
      </div>
      <div class="stat-item">
        <span class="stat-number stat-number--blue">24/7</span>
        <span class="stat-label">Support disponible</span>
      </div>
      <div class="stat-item">
        <span class="stat-number stat-number--orange">100%</span>
        <span class="stat-label">Sécurisé</span>
      </div>
    </section>
  </div>
</template>
