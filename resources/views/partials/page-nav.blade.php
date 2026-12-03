@php
  $navItems = config('navigation');
  $currentKey = $currentPage ?? 'home';
  $normalizedKey = in_array($currentKey, ['hiragana', 'katakana', 'aksara'], true)
    ? 'aksara'
    : ($currentKey === 'monster' ? 'games' : $currentKey);

  $currentIndex = 0;
  foreach ($navItems as $idx => $item) {
      if ($item['name'] === $normalizedKey) {
          $currentIndex = $idx;
          break;
      }
  }

  $currentItem = $navItems[$currentIndex] ?? $navItems[0];
  $prevItem = $navItems[$currentIndex - 1] ?? null;
  $nextItem = $navItems[$currentIndex + 1] ?? $navItems[0];
  $subLabel = isset($kanaType)
    ? ucfirst($kanaType)
    : ($currentKey === 'monster' ? 'Sky Atk Defense' : null);
@endphp

<div id="sij-route-progress" class="sij-route-progress" aria-hidden="true"></div>
<nav class="sij-page-nav" id="sij-page-nav" aria-label="Navigasi Halaman" @if($normalizedKey === 'home') hidden @endif>
  <div class="sij-page-nav-inner">
    <div class="sij-breadcrumb" id="sij-breadcrumb">
      <a href="{{ route('home') }}" class="sij-crumb-link" onclick="if(typeof showPage==='function'){event.preventDefault();showPage('home');}" aria-label="Kembali ke Beranda">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
        <span>Beranda</span>
      </a>
      <span class="sij-crumb-sep" aria-hidden="true">/</span>
      <span id="sij-crumb-trail">
        @if($subLabel)
          <a href="{{ route($currentItem['route']) }}" class="sij-crumb-link" onclick="if(typeof showPage==='function'){event.preventDefault();showPage('{{ $currentItem['name'] }}');}">{{ $currentItem['label'] }}</a>
          <span class="sij-crumb-sep" aria-hidden="true">/</span>
          <span class="sij-crumb-current" aria-current="page">{{ $subLabel }}</span>
        @else
          <span class="sij-crumb-current" aria-current="page">{{ $currentItem['label'] }}</span>
        @endif
      </span>
    </div>
  </div>
</nav>
