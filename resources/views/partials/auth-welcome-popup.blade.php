@if(session('auth_welcome_loading'))
{{-- POST-AUTH WELCOME LOADING POPUP (RENDERED AT BODY TOP BEFORE PAGE CONTENT) --}}
<div id="sij-auth-welcome-popup" class="sij-auth-welcome-popup" role="dialog" aria-modal="true" aria-labelledby="sij-auth-welcome-title">
  <div class="sij-auth-welcome-card">
    <div class="sij-auth-welcome-title" id="sij-auth-welcome-title">{{ session('auth_welcome_loading') }}</div>
    <sakuga-progress id="sij-auth-welcome-progress" label="{{ $welcomeLabel ?? 'Menyiapkan halaman belajar' }}" done-label="Siap"></sakuga-progress>
  </div>
</div>
<script>
  (function() {
    var pop = document.getElementById('sij-auth-welcome-popup');
    var clearLoading = function() {
      document.body.classList.remove('sij-auth-loading');
      if (pop) pop.hidden = true;
    };
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      clearLoading();
      return;
    }
    var runWelcomeProgress = function() {
      var prog = document.getElementById('sij-auth-welcome-progress');
      if (!pop || !prog) {
        clearLoading();
        return;
      }
      var closed = false;
      var closePop = function() {
        if (closed) return;
        closed = true;
        if (typeof prog.reset === 'function') prog.reset();
        clearLoading();
      };
      prog.addEventListener('sakuga:done', function() {
        setTimeout(closePop, 320);
      }, { once: true });
      setTimeout(function() { if (typeof prog.set === 'function') prog.set(0.5); }, 40);
      setTimeout(function() { if (typeof prog.set === 'function') prog.set(1); }, 240);
      setTimeout(closePop, 2400);
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', runWelcomeProgress);
    } else {
      runWelcomeProgress();
    }
  })();
</script>
@endif
