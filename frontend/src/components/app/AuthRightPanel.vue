<template>
  <div class="bg-muted relative hidden lg:flex flex-col overflow-hidden">
    <!-- Hero image fills the panel -->
    <img
      src="/auth-hero.png"
      alt="SmartFloat Platform"
      class="absolute inset-0 h-full w-full object-cover"
    />
    <!-- Gradient overlay for legibility -->
    <div class="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-zinc-900/10"></div>

    <!-- Branding content pinned to bottom -->
    <div class="relative mt-auto z-10 p-10 space-y-6">
      <div class="space-y-3">
        <h2 class="text-3xl font-bold text-white leading-tight">
          Move money at the<br />speed of trust.
        </h2>
        <p class="text-zinc-300 text-sm leading-relaxed max-w-sm">
          SmartFloat is a next-generation electronic float management platform engineered for agents, MFIs, and networks who demand precision, security, and liquidity at scale.
        </p>
      </div>

      <div class="grid grid-cols-3 gap-4 pt-2">
        <div class="space-y-1">
          <div class="text-emerald-400 font-bold text-2xl">99.9%</div>
          <div class="text-zinc-400 text-xs">Platform uptime</div>
        </div>
        <div class="space-y-1">
          <div class="text-emerald-400 font-bold text-2xl">< 2s</div>
          <div class="text-zinc-400 text-xs">Transfer speed</div>
        </div>
        <div class="space-y-1">
          <div class="text-emerald-400 font-bold text-2xl">256-bit</div>
          <div class="text-zinc-400 text-xs">Encryption</div>
        </div>
      </div>
    </div>
  </div>
</template>
