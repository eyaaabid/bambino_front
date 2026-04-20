<template>
  <div class="app-shell">
    <main class="site-main">
      <slot />
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <p>Suivi de grossesse moderne, humain et securise.</p>
        <div class="footer-links">
          <NuxtLink to="/maman/signup">Creer un compte</NuxtLink>
          <NuxtLink to="/pro/signin">Espace pro</NuxtLink>
          <NuxtLink to="/pro/signup">Inscription pro</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
