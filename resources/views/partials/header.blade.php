@php
  $navItems = config('navigation');
@endphp
<nav class="navbar" id="navbar">
  <a href="{{ route('home') }}" class="nav-logo" title="Ke beranda" aria-label="Ke beranda">
    <span class="logo-crest" aria-hidden="true">
      <img src="{{ asset('img/logo-sijapanese.jpg') }}" alt="SIJapanese" class="logo-crest-img" width="32" height="32" decoding="async" fetchpriority="high" />
    </span>
    <span class="logo-text">SI<span class="logo-accent">Japanese</span></span>
  </a>

  <div class="nav-links">
    @foreach($navItems as $item)
      @php
        $isActive = false;
        if (isset($item['active_patterns'])) {
          foreach ($item['active_patterns'] as $pattern) {
            if (request()->routeIs($pattern)) {
              $isActive = true;
              break;
            }
          }
        } elseif (isset($item['route'])) {
          $isActive = request()->routeIs($item['route']);
        }
      @endphp
      <a href="{{ route($item['route']) }}"
         class="nav-btn {{ $isActive ? 'active' : '' }}"
         data-page="{{ $item['name'] }}"
         @if($isActive) aria-current="page" @endif>
        <span>{{ $item['label'] }}</span>
      </a>
    @endforeach
  </div>

  <div class="nav-user-widget" id="nav-user-widget"></div>
</nav>
