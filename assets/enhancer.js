/**
 * Harry Flix Native UI, Theme, Library & Motion Engine v3.5.6 (Beta 2)
 * - Authoritative Android Native Back Gesture & Overlay Stack
 * - Animated Icon-Origin Profile Popup ("Harry Flix Activated Successfully")
 * - Tri-Mode Theme Engine + Follow System (Grey Dark, AMOLED Dark, Light Mode)
 * - Nested Settings + Beta Testing + Advanced (Screen Refresh Rate & System Intensity Blur/Liquid Glass)
 * - Smooth Sliding Tab Pill, Animated Like/Save Red Fills & Transparent-Blur Seasons Popup
 * - Portrait-Default Video Player, Smooth Expand/Compress Toggle & Auto Sensor Rotation
 */
(function () {
  'use strict';

  const NM_VERSION = '3.5.6';
  const NM_BUILD = 356;
  const NM_CHANNEL = 'Beta 2';
  const HF_AUTH_API_BASE = String(window.__HF_AUTH_API_BASE__ || 'https://hairflix-api-production.up.railway.app').replace(/\/+$/, '');
  const NM_HARRY_FLIX_ICON_URI = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="hf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff243b"/><stop offset=".56" stop-color="#ed174f"/><stop offset="1" stop-color="#a331ff"/></linearGradient><filter id="glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="10"/></filter></defs><rect width="512" height="512" rx="92" fill="#101317"/><path d="M153 103v306m206-306v306M153 256h206" stroke="url(#hf)" stroke-width="58" stroke-linecap="square" filter="url(#glow)" opacity=".8"/><path d="M153 103v306m206-306v306M153 256h206" stroke="url(#hf)" stroke-width="48" stroke-linecap="square"/><path d="M160 111v111m0 72v108m192-300v108m0 72v120" fill="none" stroke="#ff9aad" stroke-opacity=".44" stroke-width="3"/></svg>');
  const NM_APP_ICON_URI = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAMCAgMCAgMDAgMDAwMDBAcFBAQEBAkGBwUHCgkLCwoJCgoMDREODAwQDAoKDhQPEBESExMTCw4UFhQSFhESExL/2wBDAQMDAwQEBAgFBQgSDAoMEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhL/wAARCACAAIADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD836eqf3s/SkQc59KkHJ+tbIybeyDgYCrj9acoDHH9K0PD3hzUfFGrW+m6DazXt9cnEcMQyT6k9gB3J4Fe+6L+zt4f0KyV/H2vXJvMDzbXSoVcRn+6ZG6n6CuDGZlQwuk3r2PruG+C81zyV8NTbiuvQ+ekhOOAPyppTHoD9K+oLT4bfDV28mHT/Esr9mkvUTP4Ba5zX/hX4KbVJrSC91fQmVVKNchblTkZGcAGvHhxDQlKzTR+i1fBrOKVLmSTfY8BxjkqPqBTXxg9Me1dr4y+Gup+Go3uoGg1PTFyRdWZzgerL1H6iuHyGXcvXvivaw+Jp1o80HdH5hnOR4rLazpYmm4y8xCQBzUDf54qZhnmoivpxXYnc+clHUUc49fSlxgZPenwR73AX5jjpXsvxE+Ffhj4ceIYNNv31S8MlnbTu0cqjBmiWQAcdg4Fexl+T4jGxlOna0d7nfgssrYqMpU7Wja9/M8YUDkcZzzSsO5wc16k2jeA1ULFba7FIXCF3uEdRnvwM/zrifFnh5/DmpvAXW4t2P7m4Tow64Poa6cdkGIwtJVJ2a8isZlNfDK8rP0/4ZGAVzyv5U2nuMMMevSkYd/zrwGrHmp9xV7c1YsbWbULqK1sInmuLiRY4o0GWdicBR75qsDlgO9e1/s5eHYP7Yv/ABFdRiVtFiRLVT0WeXIDn6KD+dcmNxSw1CVR9D6ThTIamdZnSwkPtPX0O48M+H4fhVoP9mWBVtfvUzq1+h+ZOMiFD2Ud/Xr9Gya3LfxKZDkq/wAxPcio7mUy3M7SEuzuxLHqTnrWdprby6t0eRhn3ya/JcRi6tepOo3uf6E5LkeCyXC0cHQglFL73pqaMd1N53mI5Vk5BH1rmPizrM7+JTMzbVNvCHxx/wAs15rpoFwZwe0Z/mK4v4kKbnWZA2Dut4sfUIP/ANVbZXKTm02eVxzzRwSlT0a/4czdJ168hztkYmPnbnhx71znjnw/DbJBrWkxCOzvnKXESjAhm68DsG5/EH1FSabcshV8nfC2CPUf/q/lXZabawa1bXOkXJxaatHhGP8AyzkHKsPoQPy96+hw1d4Sumtmfiua5ZDiDLZU561EtG979NfwZ44VyDzURHYj6e9aGoaXc6Tf3FjfxlLi1kMci+4OPyqo6Y4x0Ffb0qikk1sz+ZsdgalCrKnNWlF2Y61lFtKGPJr2L453r3fiCOdmLN5dqpJOekKj+leKSEhDzzXs3xLtzPcAtywNuM/9sz/hX3XDmLccJXpd7f1+B9RwvRlVwOJgv7v6nnl7evb+dyf9aP61uwXEOo3V1a6gnm205XI7oSo+YVg63bFIpm7eeAPfrWjpETPqe4d5EH/jor3MPX9o/ZVNU/8AgnZDCt4t05K6b/zMXxN4cufDF8Ibsb4pl328w6SJ6/Ud6xh3Br27xXpCa18JZ7y4wZtFuIjbnvhzhh9P/rV4gSQwxXwucYNYbEuC2eqPn+LMh/srFqMfhmuZD4V3uPWvoH4BTCPwp4mRfvNcWoz/AN9V4Fa4Bye1e5/AFs+HfEZ7C7tv5NXxXEMv9jmfc+DkEuIaPnc6GU4uJR3DH+dZGmSBmYZ/5bPx+JrRvZNmpTccGQ/zNYGjT5uCp6mZ/wCZr8zpwbotn9qYrGRWKoR82v8A0k6xFMkMkg6hNr/mK43xtiXWpVAz+7jXj12Cux0udYpws/MUo2v/AENcv41s/L1mcqQY5Au1xyOAK7cBUUXzdTyeLqUqmEslotflb/M89nj+y3gYHCT8MewOf8cH8a6Xw+7PG0CkrNCd8XsQecfjVe60w3lo6qpMpBZOP4h1H+fUVDoc7J5cqE+bEcHPcjp+Y4+or3MRapTuj8gyxSwuN5Zbfp1/zNf4q+HP7R0ax8VWKjzCRa6mij7kgHyt9CBj8B615TKmDn1r6S8Gy2WoSXOk6wA2m+IIDC2f+WbnlHHuDj8hXgfirQrjw1rl9pmoLtlspmjI+h4I9u/416+Q49zj7GW6PgfFbhiFCazCitJb/wCf9fqc5Mv3hivePiDbeYQTwMW7H3+Rq8LkG4nFfRfxDh/eAgcGODA9f3Zr9Cyqv7NT80fNeHmE9vSxK7W/U8m8QQYspeDj7SuP1rS8P2wa5yRz5y4P4CneJLcLYyE4z9oTt04ar3huJdsbP/FMoU/hX1OHqfvIvyPoaeX2zXlfr+LOj1J9nwl1wN90zwD/AMfFeE3kZjk4GAele5+IVKfCLWC3Tz4fz81a8RvRvjUjqK+d4hq8+Kj5RX6nzPiVC9alF9IojtxgEmvfP2e7cHwZ4rlPVbyzH5768Ftx8vavoL9n/A8BeKwepvrLj/vuvz3iB/7HM7fCJP8A1gokt+S+oygD/lr/AFNYOhAC/ZT2mf8Ama3JpC15Iw7zY/nWHo8gXVHB/wCezfzNfn1FP2LXkf17jpRWKoS83+h00CmR41HdiP1qtqFqmo/2jbJzNp8uHHcZGQfp1/I1btG/fwHr+8b9GFcVrfiv/hFvjdqMMz/8S+7ZLa7J6BWVSG/4CcH6Zrpy7BvEKXLulc4+KOI6OVYfDyr/AAVJ8j9Gn/wDXsrLzFUBcNjqP7w/xHH4Vzeq6edH1w8bILweYhxwpzz+R5+hr0bUdLOk3bxFdqnBUjuOxH+e1Yni3Sv7T0lpIR+/g/eR4HcfeH4/4VvhcQ+d05HzHEWUqhTp4qjqt7/13RR065MSo33QTuGDypzz+R5qv8c9PXX9L0/xVaKPtEQWz1ML3IGEk/Hof+A1Boc32iEI3O/kf7wH9R/Kuj0V4NRtLrStTAe11CIwSr6ZHDD3/riujDVnhsVGp955uZ5bDOsnqYF7yV4Pz7Hz0p3H5a+l/HsZENuX+8YoeP8AtnXzvrOh3HhzWbvT70fvbSUruxww7MPYjB/GvpLx9FuW0YjH+jw8f9sxX6ZRxcYxuuqPyrwnyqrTeYUaitKHKn97PLfFYK2Umcczp/7NU/h4kWkO7oLmPGKZ4ujJs3Y8fvk/9mqbw/n7HAQORcpX0uDxfM4u/wDVz3K+F5c4mvL9To/FHy/BzXAOc3EBz/21WvCJv9UPpX0B4njx8F9bOBjz7c/+RVrwGYEIOOteTmtTnxF/JHwPipRdPH0l/wBO4/kFscr+Fe7fAV8eDvEoPa+tP5NXhFmQVIBr3P4DjPhHxL3IvrQD8nr4ziNf7DUK8H3/AMZFQXdP8i45VZ2JP/Lb+prn9Pl26sWGP9c+PzNbN64jc5/56/41y9pORqg2kcyN/M18ThKXND1P6mzrFKnXox7P9UdvYzbp4c95n/8AQhXlfxaTzviVrJHOZIz9f3a16HpFwXu4Fzkec/8AMV5/8UWCfETVDkHLpx/2zWva4bhy4iafY/NfGSt7Th/Dyj0qfoez+AbsePvhakwbzNW8MOtvdA8s0JH7t/yBU+6+9UkOfkHBByM/qK4L4JeO4vAPju3l1Fj/AGRqsZs9RTqDC/8AFj1U4b/gNeteN/D7+GtdmgUDy2PmQMOQyn0rgzvBvC4rnjs9T6Hw8zqOdZN9UrO8ktP1+56/PyPKL20bRdZmiQ7Y5G82Eg5A5zj8D/Ste3dBNHcRHCyfeH909x+B/pUniu1F5ZpPEPntjnp/Cf8AP6CqGhSiXMMnSQbl9mHUfl/KsZzVSlz/AHnVhcPUwmMVF9HeIfFfwwdZ0u11+zUG4tgIb1QOq5+Vz+J/8e9q9E8aFZ4YGGSBawn/AMcFYkEgntJLeYB0dTFMh6MMVo65eI0UUe/L+Uic+ygf0r2MmzGpPDzhN/Cv1R9FhOG8LgswxOMp2Ua8V96v/medeMI9+mkpz++T/wBmpdBTFjH2xOpqz4sjC2LgdfPX+TUmggCxjyP+Wozn6V9zgcXaEX/W5+fYzBL+2Z3/AJTofEuT8GdaT/prAf8AyKteAXAyg+tfRHiaLZ8F9cc9DJbAfjIK+drhvl4odb2krn5R4x0lTzGkv7kfyGWTBZdp/iFe5fBGbyfDPiCHgM93bOPfaG/xrwVCVII6g8V7p8EU+1eG9fuGIUWskJY/UEYrxOIo/wCxTZ5XgzUi+IaSe6uNvLrzJfvDPm/41zVpMf7WB6YlP8zV2/kxIGDdJj/WubsL7ffHJ+bzDj8zXzeX4e8Y2P3TP82SxUFJ63/yO90iYi8tuc5nb/0IVxXxUQR/EHUweSWjP/ji11Whyr9rts85mY59PmFcl8XH2fELVM54Mf8A6AtdeSRti5r+up8z4n1oz4Zptv7a/wDSTm2bYo29V5FfSXhHxSfiT8LIGuXD6z4UK282T88tuR+7b3wBt/4D718xm4BwOc5zya674XeM/wDhEPF9vLcOVsL0fZr5SePLYj5j/unB/A162c4P6xhnbdH5h4ccVvKc4pKT9yTSf9fgeqmEShgw+R+G9v8AP9K5kWjWF5JCuVMTbkP8q9C1bSzpeqSQAboZBuiPUFT/AIdK5bxBalCk6j5ozscj09f8+lfneHqSjKVOR/YWa4OlWoxxVLW2vyYkd9slilUYSTh/b/8AVW5rdistnDeQHLQH94B3Hr+FcpExwUPRjkV2VrKFCpJ8yMuCPXNenl9RUpyXf/gl4SMsVQlB9LNf18jlPEtuHsi2M7p1/k1VNHRfIRT95ZOlbfiGH7JbPCeQj7kY91IOKq6Fp2+GaXosbA5+or6vAYp+yk3sl+p8xmGAU80i47yRp+LpFj+EGtRBskyWzAf9tBXzjcP8pC17947nFt8O9TiJ+8YgPfEi189yHcx9M+tezgHz0YT7r9Wfz347SVPOYU1vyITOG9iK9D+FHjCDRZtR0nVHMVlrMIVZM/6udeUP0OSPyrzp1zg9x0oPzjB6+tdOJw8a9J05bM/G8gzuvlGOhiqL1ien39w8I2TjEiyHP681yVlOU1EsDx5n+NR6b4le4jSz1ZjuXiKc9T7GmRKy3fTgscGvCoYJ4eah0ufsNfiiGbexqweq3X9f1+DO+8PXW68tPTzWz/30KwfjJJv+I2rFBhS0WB6fu1p2gXvl3lsAfuytn8xWd8VLnz/HupP0DGPr67BXPldHlxc/67ndx3mKr8MQjfXnX/pJzIYnHOacxDMhByBweKriTnJ71LE+HBPOemK+llA/BKVdxmmfU3wx19fG3w3gM/7zVPDhFtOTyzwkfu2P4DH1X3qlq0SnzEJBVxj6e9eQfCv4kT/DbxNHfrF9psLlDb39rn/XQnqB6MDyD6j3r27U5NK13y9Q8G3QvrC5G44GDHnqpXqCO4r89zvLZUa7qQjoz+z/AAr41w+Z5esHXnaolbXr/X62OGaNoTtIJKnt6V1g42+6g1l3lh9mk4wwY8Ec1qHcojIH8Irw3OV1bdH63lWFdCU0/L9Str8DX2jEJzLA+fqncf1qz4W0+S40+e3QAyvLGEUd+DVyz0+61KTFnE0r9do71538RfidF4PtrjQvCM4m1ebK3t9GeLf1jjP971Pb69Pfyn6xNexto/6/M+R4zzvLuH/+FCvL30tI+f8AX9btZPxt8WwC8HhzSJhMtq4a9kQ5XzB0QfQkk/gOxry7bjr1HWo44yG8yYlnbkknOTT8Zb2r9CoUlSpRguiP4b4r4kxOfZnUxtd6vbyQ+mMNvP6U+ggHrWiPmWiJ0Ei4bnNX9L8RSaUQLuyh1GIdPMcqw/EVTKZ6cetN5TgihxTdzpwuNrYeXNTdmdBH4+sIpFdPDiK6nIxfvx/47VDxT4lfxb4gvNYntYrJrwqfIiJKphQvBP0zWacE/d+lNKEjnisoYeEZcy3O/F5/jcTh/q9Sd4XvbzWg1eSfftUqH16U3YPTmnAY4FbM8eMi0jDuc565rQ0bXNU8OXf2nQbyW1dvvhT8rj0ZTwR9ayFbGM9Kmjlx3+tc1WjGorNXPXwGY1cNNTpycWuqPUbL456iIVi1rR9Nvsf8tVDRMfyyP0rpT+0ZpqWiRDwRZMUUfM985z/47Xh32kqMUyS4eQYPT2FeVPJcPKXNyn6Bh/FDOsNS5I15O2x6R4v/AGh9c1nT5NO8OWVn4ftZl2ytaZMjj03noPpXlKREMXk+ZzySamYAHnrTcFu/FelhcHSoK0EfFZ7xNmOcVOfF1HIM0qjjkYo2DvTq6z54/9k=';

  // ==========================================
  // 0. SYNCHRONOUS THEME BOOTSTRAP & RE-ASSERT HOOK
  // ==========================================
  function getSystemIsDark() {
    try {
      if (window.NetMirrorNative && typeof window.NetMirrorNative.isSystemDarkMode === 'function') {
        return !!window.NetMirrorNative.isSystemDarkMode();
      }
    } catch (e) {}
    try {
      return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e2) {
      return true;
    }
  }

  function getThemeState() {
    var dark = localStorage.getItem('nm_theme_dark');
    if (dark === null) { dark = '1'; localStorage.setItem('nm_theme_dark', '1'); }
    var follow = localStorage.getItem('nm_theme_follow_system');
    if (follow === null) { follow = '0'; localStorage.setItem('nm_theme_follow_system', '0'); }
    var amoled = localStorage.getItem('nm_theme_amoled');
    if (amoled === null) { amoled = '0'; localStorage.setItem('nm_theme_amoled', '0'); }

    var manualDark = dark === '1';
    var followSystem = follow === '1';
    var amoledOn = amoled === '1';
    var systemDark = getSystemIsDark();
    var effectiveDark = followSystem ? systemDark : (amoledOn ? true : manualDark);
    var effectiveAmoled = effectiveDark && amoledOn;

    return {
      dark: effectiveDark,
      manualDark: manualDark,
      followSystem: followSystem,
      systemDark: systemDark,
      amoled: amoledOn,
      effectiveAmoled: effectiveAmoled
    };
  }

  function applyThemeClasses(animate) {
    var st = getThemeState();
    var root = document.documentElement;
    if (!root) return st;
    var targetClass = !st.dark
      ? 'nm-theme-light'
      : (st.effectiveAmoled ? 'nm-theme-amoled' : 'nm-theme-dark');

    if (animate === true && !root.classList.contains(targetClass)) {
      root.classList.add('nm-theme-animating');
      clearTimeout(window.__NM_THEME_ANIM_TIMER__);
      window.__NM_THEME_ANIM_TIMER__ = setTimeout(function () {
        root.classList.remove('nm-theme-animating');
      }, 420);
    }

    root.classList.remove('nm-theme-dark', 'nm-theme-amoled', 'nm-theme-light');
    root.classList.add(targetClass);
    return st;
  }

  const DEFAULT_BLUR_PX = 22;
  const DEFAULT_TRANSPARENCY_PCT = 54;

  function getBlurIntensityPx() {
    const raw = parseInt(localStorage.getItem('nm_blur_px') || '', 10);
    if (!Number.isFinite(raw)) {
      localStorage.setItem('nm_blur_px', String(DEFAULT_BLUR_PX));
      return DEFAULT_BLUR_PX;
    }
    return Math.max(0, Math.min(40, raw));
  }

  function applyBlurIntensity(px) {
    const val = typeof px === 'number' && Number.isFinite(px)
      ? Math.max(0, Math.min(40, Math.round(px)))
      : getBlurIntensityPx();
    const root = document.documentElement;
    if (root) {
      const soft = Math.round(val * 0.55);
      root.style.setProperty('--nm-blur-px', val + 'px');
      root.style.setProperty('--nm-blur-soft-px', soft + 'px');
    }
    return val;
  }

  function getTransparencyPct() {
    const raw = parseInt(localStorage.getItem('nm_transparency_pct') || '', 10);
    if (!Number.isFinite(raw)) {
      localStorage.setItem('nm_transparency_pct', String(DEFAULT_TRANSPARENCY_PCT));
      return DEFAULT_TRANSPARENCY_PCT;
    }
    return Math.max(0, Math.min(100, raw));
  }

  function applyTransparencyIntensity(pct) {
    const val = typeof pct === 'number' && Number.isFinite(pct)
      ? Math.max(0, Math.min(100, Math.round(pct)))
      : getTransparencyPct();
    const root = document.documentElement;
    if (root) {
      const alpha = (0.96 - (val / 100) * 0.92).toFixed(3);
      const topAlpha = (0.92 - (val / 100) * 0.86).toFixed(3);
      root.style.setProperty('--nm-glass-alpha', alpha);
      root.style.setProperty('--nm-glass-top-alpha', topAlpha);
    }
    return val;
  }

  applyThemeClasses(false);
  applyBlurIntensity();
  applyTransparencyIntensity();

  // Re-assert back handler & theme whenever UIEnhancer.inject() runs again
  if (typeof window.__NM_REASSERT__ === 'function') {
    window.__NM_REASSERT__();
  }

  if (window.__NM_ENHANCED_V355__) return;
  window.__NM_ENHANCED_V355__ = true;

  // ==========================================
  // 1. SAFE STORAGE & LIBRARY ENGINE (History, Likes, Saved, Video Quality)
  // ==========================================
  const DAY_MS = 86400000;

  function safeParseJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSaveJson(key, arr) {
    try {
      localStorage.setItem(key, JSON.stringify(arr));
      return true;
    } catch (e) {
      if (key === 'nm_history' && Array.isArray(arr) && arr.length > 50) {
        try {
          localStorage.setItem(key, JSON.stringify(arr.slice(0, 50)));
          return true;
        } catch (e2) {}
      }
      return false;
    }
  }

  function getHistoryCutoffTs(nowMs) {
    const d = new Date(nowMs || Date.now());
    const startOfToday = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    return startOfToday - 14 * DAY_MS; // Max 15 calendar days (today + 14 prior days)
  }

  function normalizeItem(item) {
    if (!item || !item.id) return null;
    const id = String(item.id).trim();
    if (!id) return null;
    const type = item.type === 'series' ? 'series' : 'movie';
    return {
      id: id,
      title: String(item.title || 'Untitled').trim() || 'Untitled',
      poster: item.poster || ('https://imgcdn.kim/poster/h/' + id + '.jpg'),
      vPoster: item.vPoster || ('https://imgcdn.kim/nf/v/200/' + id + '.jpg'),
      type: type,
      ts: typeof item.ts === 'number' && item.ts > 0 ? item.ts : Date.now(),
      extra: item.extra ? String(item.extra) : ''
    };
  }

  const NMLibrary = {
    prune: function (nowMs) {
      const cutoff = getHistoryCutoffTs(nowMs);
      const list = safeParseJson('nm_history', []);
      const seen = new Set();
      const kept = [];
      list.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
      for (let i = 0; i < list.length; i++) {
        const it = normalizeItem(list[i]);
        if (!it) continue;
        if (it.ts < cutoff) continue;
        if (seen.has(it.id)) continue;
        seen.add(it.id);
        kept.push(it);
        if (kept.length >= 500) break;
      }
      safeSaveJson('nm_history', kept);
      return kept;
    },
    addHistory: function (item) {
      const norm = normalizeItem(item);
      if (!norm) return [];
      norm.ts = typeof item.ts === 'number' ? item.ts : Date.now();
      const current = safeParseJson('nm_history', []).filter(function (x) {
        return x && String(x.id) !== norm.id;
      });
      current.unshift(norm);
      safeSaveJson('nm_history', current);
      return this.prune();
    },
    getHistory: function () {
      return this.prune();
    },
    clearHistory: function () {
      safeSaveJson('nm_history', []);
    },
    getSaved: function (typeFilter) {
      const list = safeParseJson('nm_saved', []).map(normalizeItem).filter(Boolean);
      if (typeFilter === 'movie' || typeFilter === 'series') {
        return list.filter(function (x) { return x.type === typeFilter; });
      }
      return list;
    },
    isSaved: function (id) {
      const sid = String(id || '');
      return safeParseJson('nm_saved', []).some(function (x) { return x && String(x.id) === sid; });
    },
    toggleSaved: function (item) {
      const norm = normalizeItem(item);
      if (!norm) return { saved: false };
      const list = safeParseJson('nm_saved', []).map(normalizeItem).filter(Boolean);
      const idx = list.findIndex(function (x) { return x.id === norm.id; });
      let saved = false;
      if (idx !== -1) {
        list.splice(idx, 1);
        saved = false;
      } else {
        norm.ts = Date.now();
        list.unshift(norm);
        saved = true;
      }
      safeSaveJson('nm_saved', list);
      return { saved: saved, item: norm };
    },
    removeSaved: function (id) {
      const sid = String(id || '');
      const list = safeParseJson('nm_saved', []).filter(function (x) { return x && String(x.id) !== sid; });
      safeSaveJson('nm_saved', list);
    },
    getLikes: function (typeFilter) {
      const list = safeParseJson('nm_likes', []).map(normalizeItem).filter(Boolean);
      if (typeFilter === 'movie' || typeFilter === 'series') {
        return list.filter(function (x) { return x.type === typeFilter; });
      }
      return list;
    },
    isLiked: function (id) {
      const sid = String(id || '');
      return safeParseJson('nm_likes', []).some(function (x) { return x && String(x.id) === sid; });
    },
    toggleLike: function (item) {
      const norm = normalizeItem(item);
      if (!norm) return { liked: false };
      const list = safeParseJson('nm_likes', []).map(normalizeItem).filter(Boolean);
      const idx = list.findIndex(function (x) { return x.id === norm.id; });
      let liked = false;
      if (idx !== -1) {
        list.splice(idx, 1);
        liked = false;
      } else {
        norm.ts = Date.now();
        list.unshift(norm);
        liked = true;
      }
      safeSaveJson('nm_likes', list);
      return { liked: liked, item: norm };
    },
    like: function (item) {
      const norm = normalizeItem(item);
      if (!norm) return [];
      const list = safeParseJson('nm_likes', []).filter(function (x) { return x && String(x.id) !== norm.id; });
      norm.ts = Date.now();
      list.unshift(norm);
      safeSaveJson('nm_likes', list);
      return list;
    },
    unlike: function (id) {
      const sid = String(id || '');
      const list = safeParseJson('nm_likes', []).filter(function (x) { return x && String(x.id) !== sid; });
      safeSaveJson('nm_likes', list);
    }
  };
  window.NMLibrary = NMLibrary;
  NMLibrary.prune();

  function getPreferredQuality() {
    const q = localStorage.getItem('nm_video_quality');
    if (q === 'low' || q === 'medium' || q === 'high') return q;
    localStorage.setItem('nm_video_quality', 'high');
    return 'high';
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function copyToClipboard(text, msg) {
    const str = String(text || '');
    const done = function () { showToast(msg || 'Copied to clipboard'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(done).catch(function () { fallbackCopy(str, done); });
    } else {
      fallbackCopy(str, done);
    }
  }

  function fallbackCopy(str, cb) {
    try {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      if (cb) cb();
    } catch (e) {
      showToast('Copy failed');
    }
  }

  // ==========================================
  // 2. INJECT HIGH-PRIORITY STYLES (THEMES, SETTINGS, MODALS, PLAYER)
  // ==========================================
  const oldStyle = document.getElementById('nm-v355-styles') || document.getElementById('nm-v350-styles') || document.getElementById('nm-v341-styles');
  if (oldStyle) oldStyle.remove();

  const styleEl = document.createElement('style');
  styleEl.id = 'nm-v355-styles';
  styleEl.textContent = `
    /* Theme CSS Variables (Default = Grey Dark) */
    :root, html.nm-theme-dark {
      --nm-bg: #121216;
      --nm-bg-site: #121214;
      --nm-surface: #1b1b20;
      --nm-surface-2: #24242a;
      --nm-card: rgba(255, 255, 255, 0.065);
      --nm-card-glass: rgba(30, 32, 40, 0.88);
      --nm-card-solid: #1e1e24;
      --nm-border: rgba(255, 255, 255, 0.11);
      --nm-divider: rgba(255, 255, 255, 0.08);
      --nm-text: #f5f5f7;
      --nm-subtext: #94a3b8;
      --nm-muted: #64748b;
      --nm-accent: #e50914;
      --nm-switch-off: rgba(120, 120, 128, 0.42);
      --nm-switch-on: #2f7cf6;
      --nm-nav-bg: rgba(18, 18, 22, 0.94);
      --nm-blob-opacity: 1;
      --nm-pill-bg: rgba(255, 255, 255, 0.08);
      --nm-pill-border: rgba(255, 255, 255, 0.15);
      --nm-shadow: 0 12px 32px rgba(0, 0, 0, 0.48);
    }

    html.nm-theme-amoled {
      --nm-bg: #000000;
      --nm-bg-site: #000000;
      --nm-surface: #09090b;
      --nm-surface-2: #121216;
      --nm-card: rgba(255, 255, 255, 0.045);
      --nm-card-glass: rgba(14, 14, 18, 0.94);
      --nm-card-solid: #0a0a0d;
      --nm-border: rgba(255, 255, 255, 0.09);
      --nm-divider: rgba(255, 255, 255, 0.07);
      --nm-text: #ffffff;
      --nm-subtext: #9ca3af;
      --nm-muted: #6b7280;
      --nm-accent: #e50914;
      --nm-switch-off: rgba(120, 120, 128, 0.36);
      --nm-switch-on: #2f7cf6;
      --nm-nav-bg: rgba(0, 0, 0, 0.96);
      --nm-blob-opacity: 0;
      --nm-pill-bg: rgba(255, 255, 255, 0.06);
      --nm-pill-border: rgba(255, 255, 255, 0.13);
      --nm-shadow: 0 12px 32px rgba(0, 0, 0, 0.85);
    }

    html.nm-theme-light {
      --nm-bg: #f3f4f6;
      --nm-bg-site: #f4f5f7;
      --nm-surface: #ffffff;
      --nm-surface-2: #e5e7eb;
      --nm-card: rgba(255, 255, 255, 0.86);
      --nm-card-glass: rgba(255, 255, 255, 0.92);
      --nm-card-solid: #ffffff;
      --nm-border: rgba(15, 23, 42, 0.09);
      --nm-divider: rgba(15, 23, 42, 0.08);
      --nm-text: #111827;
      --nm-subtext: #4b5563;
      --nm-muted: #6b7280;
      --nm-accent: #e50914;
      --nm-switch-off: rgba(120, 120, 128, 0.28);
      --nm-switch-on: #2f7cf6;
      --nm-nav-bg: rgba(244, 245, 247, 0.95);
      --nm-blob-opacity: 0.45;
      --nm-pill-bg: rgba(15, 23, 42, 0.06);
      --nm-pill-border: rgba(15, 23, 42, 0.12);
      --nm-shadow: 0 10px 28px rgba(15, 23, 42, 0.10);
    }

    /* Smooth Theme Switching Cross-Fade (Active only for 420ms during theme change) */
    html.nm-theme-animating,
    html.nm-theme-animating body,
    html.nm-theme-animating .app,
    html.nm-theme-animating #nm-settings-screen,
    html.nm-theme-animating .nm-subpage,
    html.nm-theme-animating #nm-settings-screen::before,
    html.nm-theme-animating .nm-subpage::before,
    html.nm-theme-animating .nm-settings-topbar,
    html.nm-theme-animating .nm-sub-header,
    html.nm-theme-animating .nm-card-group,
    html.nm-theme-animating .nm-item,
    html.nm-theme-animating .nm-item-title,
    html.nm-theme-animating .nm-item-subtitle,
    html.nm-theme-animating .nm-section-title,
    html.nm-theme-animating .nm-settings-title-lg,
    html.nm-theme-animating .nm-sub-title,
    html.nm-theme-animating .nm-top-icon-btn,
    html.nm-theme-animating .nm-sub-back,
    html.nm-theme-animating #nm-floating-dock,
    html.nm-theme-animating .nm-capsule-bar,
    html.nm-theme-animating .nm-hist-row {
      transition:
        background-color 360ms cubic-bezier(0.22, 1, 0.36, 1),
        color 300ms cubic-bezier(0.22, 1, 0.36, 1),
        border-color 300ms cubic-bezier(0.22, 1, 0.36, 1),
        opacity 360ms cubic-bezier(0.22, 1, 0.36, 1) !important;
    }

    .nm-item.nm-disabled {
      opacity: 0.44;
      pointer-events: none;
      filter: grayscale(0.2);
      transition: opacity 260ms ease;
    }

    /* 1. Suppress legacy ad elements, legacy floating popups, and clutter */
    .info2, .adboxing, .dark-bg, #ad-banner-test, .appdownload, .app-download,
    #setting-box, #loginform, div[style*="max-width:700px"][style*="position:fixed"],
    div[style*="background:rgb(255,0,0)"],
    #exampleModalScrollable .btn-close-moveable,
    #exampleModalScrollable .scroll-box {
      display: none !important;
      visibility: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
      height: 0 !important;
      max-height: 0 !important;
      overflow: hidden !important;
    }

    /* 2. Global Smooth Scrolling & Hardware Acceleration */
    * {
      -webkit-tap-highlight-color: transparent !important;
      -webkit-font-smoothing: antialiased !important;
      box-sizing: border-box !important;
    }

    html, body {
      scroll-behavior: smooth !important;
      overscroll-behavior-y: contain !important;
      background-color: var(--nm-bg-site) !important;
      color: var(--nm-text) !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
    }

    /* Dark / AMOLED site surfaces */
    html.nm-theme-dark body, html.nm-theme-dark .app,
    html.nm-theme-dark #exampleModalScrollable .modal-content,
    html.nm-theme-dark #search {
      background-color: #121214 !important;
    }
    html.nm-theme-dark .spotlight .gradient {
      background: linear-gradient(rgba(18,18,20,0) 40%, rgba(18,18,20,0.45), #121214 99%) !important;
    }
    html.nm-theme-amoled body, html.nm-theme-amoled .app,
    html.nm-theme-amoled #exampleModalScrollable .modal-content,
    html.nm-theme-amoled #search {
      background-color: #000000 !important;
    }

    /* 3. 60/120 FPS Snappy GPU Poster Cards */
    .tray-item, .card, .poster, .video-card, .modal-img-poster, .m-c-l, .slider-item, .post-data {
      transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1) !important;
      border-radius: 10px !important;
    }

    .tray-item:active, .card:active, .video-card:active, .slider-item:active, .post-data:active {
      transform: scale(0.96) !important;
      transition: transform 120ms cubic-bezier(0.2, 0.8, 0.2, 1) !important;
    }

    /* 4. Legacy Bottom Nav Hidden + Floating Pill Dock */
    .bottom-navigation-container {
      display: none !important;
      visibility: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
      height: 0 !important;
      max-height: 0 !important;
      overflow: hidden !important;
    }

    .footer {
      background: transparent !important;
      height: 104px !important;
      pointer-events: none !important;
    }

    #nm-floating-dock {
      position: fixed;
      bottom: 18px;
      left: 50%;
      transform: translateX(-50%);
      width: calc(100% - 28px);
      max-width: 410px;
      height: 72px;
      border-radius: 9999px;
      overflow: hidden;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      align-items: center;
      padding: 0 10px;
      z-index: 20;
      user-select: none;
      -webkit-user-select: none;
      background: linear-gradient(180deg, rgba(22, 26, 30, 0.92) 0%, rgba(13, 16, 20, 0.96) 100%);
      backdrop-filter: blur(22px) saturate(140%);
      -webkit-backdrop-filter: blur(22px) saturate(140%);
      border: 1.5px solid rgba(255, 255, 255, 0.10);
      box-shadow:
        0 20px 44px rgba(0, 0, 0, 0.85),
        inset 0 1px 1px rgba(255, 255, 255, 0.12),
        inset 0 -1px 1px rgba(255, 255, 255, 0.04);
      transition: transform 320ms cubic-bezier(0.16, 1, 0.3, 1), opacity 260ms ease;
    }

    html.nm-theme-amoled #nm-floating-dock {
      background: linear-gradient(180deg, rgba(16, 18, 22, 0.94) 0%, rgba(6, 7, 10, 0.98) 100%);
    }

    html.nm-theme-light #nm-floating-dock {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.90) 0%, rgba(244, 245, 248, 0.95) 100%);
      border: 1.5px solid rgba(15, 23, 42, 0.10);
      box-shadow:
        0 14px 36px rgba(15, 23, 42, 0.16),
        inset 0 1px 1px rgba(255, 255, 255, 0.95);
    }

    body.overflow3 #nm-floating-dock,
    body.nm-player-active #nm-floating-dock,
    body:has(#player:not(.hide)) #nm-floating-dock,
    body:has(#jw.jwplayer) #nm-floating-dock {
      display: none !important;
      visibility: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
      transform: translateX(-50%) translateY(140%) !important;
    }

    .nm-dock-follower {
      position: absolute;
      left: 0;
      pointer-events: none;
      transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), width 0.4s cubic-bezier(0.22, 1, 0.36, 1);
      will-change: transform;
    }

    #nm-dock-ambient {
      top: 0;
      bottom: 0;
      height: 100%;
      width: 80px;
      z-index: 0;
      background: radial-gradient(
        circle at 50% 60%,
        rgba(255, 38, 24, 0.28) 0%,
        rgba(255, 38, 24, 0.12) 40%,
        rgba(255, 38, 24, 0) 72%
      );
    }
    html.nm-theme-light #nm-dock-ambient {
      background: radial-gradient(
        circle at 50% 60%,
        rgba(255, 38, 24, 0.18) 0%,
        rgba(255, 38, 24, 0.08) 42%,
        rgba(255, 38, 24, 0) 72%
      );
    }

    #nm-dock-top-ref {
      top: 0;
      height: 1.5px;
      width: 48px;
      z-index: 20;
      background: radial-gradient(
        ellipse at center,
        rgba(255, 50, 35, 0.55) 0%,
        rgba(255, 50, 35, 0) 75%
      );
    }

    #nm-dock-bar {
      bottom: 1px;
      height: 2.5px;
      width: 36px;
      z-index: 20;
      background: #ff2a1f;
      border-radius: 999px;
      box-shadow: 0 0 10px #ff2a1f, 0 -2px 12px rgba(255, 42, 31, 0.9);
    }

    .nm-dock-item {
      position: relative;
      z-index: 10;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      width: 100%;
      padding: 2px 0 0 0;
      margin: 0;
      background: transparent;
      border: none;
      outline: none;
      cursor: pointer;
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .nm-dock-item:active {
      transform: scale(0.92);
    }

    .nm-dock-icon {
      color: #8c9bae;
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.4s cubic-bezier(0.22, 1, 0.36, 1), filter 0.4s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .nm-dock-icon svg {
      width: 22px;
      height: 22px;
      display: block;
    }

    .nm-dock-label {
      color: #8c9bae;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: -0.01em;
      line-height: 1;
      transition: color 0.4s cubic-bezier(0.22, 1, 0.36, 1), text-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    }

    html.nm-theme-light .nm-dock-icon,
    html.nm-theme-light .nm-dock-label {
      color: #64748b;
    }

    .nm-dock-item.active .nm-dock-icon {
      color: #ff2a1f !important;
      filter: drop-shadow(0 0 8px rgba(255, 42, 31, 0.65));
      transform: translateY(-1px);
    }

    .nm-dock-item.active .nm-dock-label {
      color: #ff2a1f !important;
      text-shadow: 0 0 12px rgba(255, 42, 31, 0.5);
    }

    .nm-dock-center {
      position: relative;
      z-index: 10;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      width: 100%;
      pointer-events: none;
      padding: 2px 0 0;
      margin: 0;
      border: 0;
      outline: 0;
      background: transparent;
      cursor: default;
    }

    .nm-dock-center-halo {
      position: absolute;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(229, 9, 20, 0.22) 0%, rgba(154, 5, 10, 0.08) 55%, transparent 75%);
    }

    .nm-dock-h-wrap {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      filter: drop-shadow(0 4px 14px rgba(229, 9, 20, 0.48));
    }

    .nm-dock-h-wrap svg {
      width: 42px;
      height: 45px;
      display: block;
    }

    /* ==========================================
       LIGHT MODE COMPLETE SITE RESTYLING (EXCLUDES VIDEO PLAYER)
       ========================================== */
    html.nm-theme-light body,
    html.nm-theme-light .app {
      background: #f4f5f7 !important;
      color: #111827 !important;
    }
    html.nm-theme-light .app a,
    html.nm-theme-light .app span,
    html.nm-theme-light .app h2,
    html.nm-theme-light .app h4,
    html.nm-theme-light .app p,
    html.nm-theme-light .tray-container .tray-wrapper .tray-carousel .tray-title .tray-link,
    html.nm-theme-light #top10 span,
    html.nm-theme-light .ott-list .ott-head {
      color: #111827 !important;
    }
    html.nm-theme-light .header:not(.hhide) {
      background: linear-gradient(#f4f5f7 5%, rgba(244,245,247,0.72) 55%, rgba(244,245,247,0) 98%) !important;
    }
    html.nm-theme-light .header.hhide .nav-container {
      background: rgba(255, 255, 255, 0.88) !important;
      backdrop-filter: blur(18px) !important;
      border-bottom: 1px solid rgba(15, 23, 42, 0.08) !important;
    }
    html.nm-theme-light .search-container .searchIcon .search-icon {
      filter: invert(1) !important;
    }
    html.nm-theme-light .cat-head {
      text-shadow: none !important;
    }
    html.nm-theme-light .cat-row {
      background: rgba(255, 255, 255, 0.82) !important;
      color: #111827 !important;
      border: 1px solid rgba(15, 23, 42, 0.14) !important;
      backdrop-filter: blur(10px) !important;
    }
    html.nm-theme-light .spotlight .gradient {
      background: linear-gradient(rgba(244,245,247,0) 40%, rgba(244,245,247,0.55) 75%, #f4f5f7 99%) !important;
    }
    html.nm-theme-light .spotlight .info {
      background: linear-gradient(rgba(255,255,255,0) 0%, rgba(244,245,247,0.92) 42%, #f4f5f7 95%) !important;
    }
    html.nm-theme-light .spotlight .info .rating {
      color: #0284c7 !important;
    }
    html.nm-theme-light .spotlight .info .genre {
      color: #4b5563 !important;
    }
    html.nm-theme-light .spotlight .info .btn-play {
      background: #111827 !important;
      color: #ffffff !important;
    }
    html.nm-theme-light .spotlight .info .btn-play .svg-icon {
      filter: invert(1) !important;
    }
    html.nm-theme-light .spotlight .info .btn-play.btn-mylist {
      background: rgba(255, 255, 255, 0.92) !important;
      color: #111827 !important;
      border: 1px solid rgba(15, 23, 42, 0.14) !important;
    }
    html.nm-theme-light .spotlight .info .btn-play.btn-mylist .svg-icon {
      filter: invert(1) !important;
    }
    html.nm-theme-light .spotlight .info .btn-play .btn {
      color: inherit !important;
    }
    html.nm-theme-light .ott-list .ott-img {
      background: #ffffff !important;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.12) !important;
      border: 1px solid rgba(15, 23, 42, 0.08) !important;
    }
    html.nm-theme-light .top10-img {
      background: #e5e7eb !important;
    }
    html.nm-theme-light .recentwatch .recent-row {
      background: #ffffff !important;
      border: 1px solid rgba(15, 23, 42, 0.08) !important;
    }
    html.nm-theme-light .bottom-navigation-container .link-container .nav-link {
      color: #4b5563 !important;
    }
    html.nm-theme-light .bottom-navigation-container .link-container.active .nav-link {
      color: #111827 !important;
      font-weight: 700 !important;
    }
    html.nm-theme-light .bottom-navigation-container .link-container .iconClass:not(.disneyplus) {
      filter: brightness(0.22) contrast(1.1) !important;
    }
    html.nm-theme-light .bottom-navigation-container .link-container.active .iconClass:not(.disneyplus) {
      filter: drop-shadow(0 0 6px rgba(229, 9, 20, 0.55)) brightness(0.22) !important;
    }
    html.nm-theme-light #search {
      background-color: #f4f5f7 !important;
      color: #111827 !important;
    }
    html.nm-theme-light #search .search-box input {
      background: #ffffff !important;
      color: #111827 !important;
      border: 1px solid rgba(15, 23, 42, 0.12) !important;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06) !important;
    }
    html.nm-theme-light #search .search-icon {
      filter: invert(1) !important;
    }
    html.nm-theme-light #search .hd-onoff-1 {
      background: #e5e7eb !important;
    }
    html.nm-theme-light #search .hd-onoff-1 p {
      color: #111827 !important;
    }
    html.nm-theme-light #search .search-p,
    html.nm-theme-light #search .ott-error {
      background: #e5e7eb !important;
    }
    html.nm-theme-light #search .top-search-solo {
      color: #111827 !important;
    }
    html.nm-theme-light #search .top-search-solo:hover {
      background: #e5e7eb !important;
    }
    html.nm-theme-light #search .top-search-play {
      border-color: #111827 !important;
    }
    html.nm-theme-light #search .top-search-play-btn {
      filter: invert(1) !important;
    }
    html.nm-theme-light .btn-search-close {
      background-color: rgba(15, 23, 42, 0.12) !important;
      filter: invert(1) !important;
    }
    html.nm-theme-light ::-webkit-scrollbar {
      background: #f4f5f7 !important;
    }
    html.nm-theme-light ::-webkit-scrollbar-thumb {
      background: #cbd5e1 !important;
    }

    /* 5. Tablet & Large Screen Optimization */
    @media (min-width: 600px) {
      .tray-container, .main-container {
        max-width: 1200px !important;
        margin: 0 auto !important;
        padding: 0 24px !important;
      }
      .tray-item, .card, .poster {
        min-width: 160px !important;
      }
      .bottom-navigation-container {
        padding-left: 20% !important;
        padding-right: 20% !important;
      }
    }

    @media (min-width: 900px) {
      .bottom-navigation-container {
        padding-left: 32% !important;
        padding-right: 32% !important;
      }
      .tray-item, .card, .poster {
        min-width: 180px !important;
      }
    }

    /* ==========================================
       6. REDESIGNED SETTINGS SUITE (60/120 FPS GPU COMPOSITED)
       ========================================== */
    #nm-settings-screen, .nm-subpage {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      background-color: var(--nm-bg);
      color: var(--nm-text);
      z-index: 1000000;
      display: flex;
      flex-direction: column;
      transform: translate3d(100%, 0, 0);
      transition: transform 340ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 340ms;
      will-change: transform;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      contain: layout style paint;
      visibility: hidden;
      pointer-events: none;
      overflow-y: auto;
      overflow-x: hidden;
      -webkit-overflow-scrolling: touch;
    }

    #nm-settings-screen.active, .nm-subpage.active {
      transform: translate3d(0, 0, 0);
      transition: transform 340ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 0s;
      visibility: visible;
      pointer-events: auto;
    }

    #nm-settings-screen::-webkit-scrollbar,
    .nm-subpage::-webkit-scrollbar {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }

    /* Soft radial gradient blobs without expensive runtime blur() pass */
    #nm-settings-screen::before, .nm-subpage::before {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      opacity: var(--nm-blob-opacity);
      z-index: 0;
      background:
        radial-gradient(circle at 80% 18%, rgba(30, 90, 120, 0.30) 0%, transparent 58%),
        radial-gradient(circle at 22% 48%, rgba(34, 110, 75, 0.22) 0%, transparent 58%),
        radial-gradient(circle at 68% 72%, rgba(96, 48, 130, 0.22) 0%, transparent 58%),
        radial-gradient(circle at 50% 8%, rgba(160, 20, 35, 0.15) 0%, transparent 50%);
    }

    .nm-settings-topbar {
      position: sticky;
      top: 0;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 40px 22px 14px 22px;
      background: var(--nm-nav-bg);
      border-bottom: 1px solid var(--nm-divider);
    }

    .nm-settings-title-lg {
      font-size: 34px;
      font-weight: 800;
      letter-spacing: -0.4px;
      color: var(--nm-text);
      line-height: 1.1;
    }

    .nm-top-icon-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--nm-pill-bg);
      border: 1px solid var(--nm-pill-border);
      color: var(--nm-text);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 180ms ease, background 180ms ease;
      flex-shrink: 0;
    }
    .nm-top-icon-btn:active {
      transform: scale(0.9);
      background: var(--nm-surface-2);
    }

    .nm-search-bar-wrap {
      padding: 0 20px 10px 20px;
      position: relative;
      z-index: 10;
      display: none;
    }
    .nm-search-bar-wrap.open {
      display: block;
    }
    .nm-search-input {
      width: 100%;
      height: 44px;
      border-radius: 14px;
      border: 1px solid var(--nm-border);
      background: var(--nm-card-glass);
      color: var(--nm-text);
      padding: 0 40px 0 16px;
      font-size: 15px;
      outline: none;
      -webkit-user-select: text !important;
      user-select: text !important;
    }
    .nm-search-input::placeholder {
      color: var(--nm-subtext);
    }

    .nm-sub-header {
      position: sticky;
      top: 0;
      z-index: 15;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 38px 16px 14px 14px;
      background: var(--nm-nav-bg);
      border-bottom: 1px solid var(--nm-divider);
    }
    .nm-sub-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .nm-sub-back {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--nm-text);
      cursor: pointer;
      background: transparent;
      border: none;
      transition: background 180ms ease, transform 180ms ease;
    }
    .nm-sub-back:active {
      background: var(--nm-pill-bg);
      transform: scale(0.9);
    }
    .nm-sub-title {
      font-size: 26px;
      font-weight: 700;
      letter-spacing: -0.3px;
      color: var(--nm-text);
    }

    .nm-sub-menu-wrap {
      position: relative;
    }
    .nm-sub-dropdown {
      position: absolute;
      right: 0;
      top: 46px;
      min-width: 170px;
      background: var(--nm-surface);
      border: 1px solid var(--nm-border);
      border-radius: 14px;
      box-shadow: var(--nm-shadow);
      padding: 6px;
      display: none;
      z-index: 50;
    }
    .nm-sub-dropdown.open {
      display: block;
    }
    .nm-sub-dropdown-item {
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      color: var(--nm-text);
      cursor: pointer;
    }
    .nm-sub-dropdown-item:active {
      background: var(--nm-pill-bg);
    }

    .nm-content {
      position: relative;
      z-index: 2;
      padding: 6px 18px 90px 18px;
      max-width: 720px;
      margin: 0 auto;
      width: 100%;
    }

    .nm-section-title {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.15px;
      color: var(--nm-subtext);
      margin: 22px 0 10px 10px;
    }

    .nm-card-group {
      background: var(--nm-card-glass);
      border: 1px solid var(--nm-border);
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.14);
    }

    .nm-item {
      display: flex;
      align-items: center;
      padding: 15px 16px;
      border-bottom: 1px solid var(--nm-divider);
      cursor: pointer;
      transition: background 180ms ease;
    }
    .nm-item:last-child {
      border-bottom: none;
    }
    .nm-item:active {
      background: var(--nm-pill-bg);
    }

    .nm-item-icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;
      flex-shrink: 0;
      color: #fff;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    }
    .nm-item-icon.sq {
      border-radius: 13px;
    }
    .nm-item-vsep {
      width: 1px;
      height: 28px;
      background: var(--nm-divider);
      margin-right: 14px;
      flex-shrink: 0;
    }

    .nm-item-text {
      flex: 1;
      min-width: 0;
    }
    .nm-item-title {
      font-size: 16.5px;
      font-weight: 600;
      color: var(--nm-text);
      margin-bottom: 2px;
      line-height: 1.25;
    }
    .nm-item-subtitle {
      font-size: 13px;
      color: var(--nm-subtext);
      line-height: 1.35;
      word-break: break-word;
    }

    .nm-profile-summary {
      display: flex;
      align-items: center;
      gap: 13px;
      padding: 18px;
      margin: 12px 0 6px;
      border: 1px solid var(--nm-border);
      border-radius: 22px;
      background: linear-gradient(135deg, rgba(229, 9, 20, 0.16), var(--nm-card-glass) 58%);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
    }
    .nm-profile-avatar {
      width: 54px;
      height: 54px;
      flex: 0 0 54px;
      display: grid;
      place-items: center;
      border-radius: 18px;
      color: #fff;
      font-size: 24px;
      font-weight: 900;
      background: linear-gradient(135deg, #ff3b4e, #9d1ce0);
      box-shadow: 0 6px 20px rgba(229, 9, 20, 0.32);
    }
    .nm-profile-summary .nm-item-text {
      flex: 1;
    }
    .nm-profile-summary .nm-item-title {
      font-size: 18px;
    }
    .nm-profile-plan-card {
      padding: 17px;
      border: 1px solid var(--nm-border);
      border-radius: 22px;
      background: var(--nm-card-glass);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.14);
    }
    .nm-profile-plan-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 8px;
    }
    .nm-profile-plan-label {
      color: var(--nm-subtext);
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .nm-profile-plan-name {
      color: var(--nm-text);
      font-size: 19px;
      font-weight: 750;
      margin-bottom: 14px;
    }
    .nm-profile-metrics {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
    .nm-profile-stat {
      min-width: 0;
      padding: 12px;
      border: 1px solid var(--nm-divider);
      border-radius: 15px;
      background: var(--nm-card);
    }
    .nm-profile-stat-label {
      display: block;
      margin-bottom: 5px;
      color: var(--nm-subtext);
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .nm-profile-stat-value {
      color: var(--nm-text);
      font-size: 14px;
      font-weight: 700;
    }
    .nm-profile-empty {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 17px;
      border: 1px solid var(--nm-border);
      border-radius: 22px;
      background: var(--nm-card-glass);
    }
    .nm-profile-empty-icon {
      width: 46px;
      height: 46px;
      display: grid;
      place-items: center;
      flex: 0 0 46px;
      color: #fff;
      border-radius: 15px;
      background: linear-gradient(135deg, #2563eb, #7c3aed);
    }
    .nm-profile-empty-icon svg {
      width: 22px;
      height: 22px;
    }
    .nm-profile-empty-title {
      color: var(--nm-text);
      font-size: 15px;
      font-weight: 700;
      margin-bottom: 3px;
    }
    .nm-profile-empty-copy {
      color: var(--nm-subtext);
      font-size: 12.5px;
      line-height: 1.4;
    }
    .nm-profile-download-action {
      margin-top: 10px;
      min-height: 38px;
      padding: 0 13px;
      border: 1px solid rgba(229, 9, 20, 0.35);
      border-radius: 11px;
      color: #ff6b75;
      background: rgba(229, 9, 20, 0.09);
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
    }

    .nm-live-hero {
      padding: 14px;
      margin: 12px 0 22px;
      border: 1px solid var(--nm-border);
      border-radius: 24px;
      background: var(--nm-card-glass);
      box-shadow: 0 8px 26px rgba(0, 0, 0, 0.20);
    }
    .nm-live-stage {
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      aspect-ratio: 16 / 9;
      min-height: 170px;
      border-radius: 18px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background:
        radial-gradient(circle at 50% 40%, rgba(229, 9, 20, 0.26), transparent 38%),
        linear-gradient(135deg, #17171c, #090a0e 72%);
      text-align: center;
    }
    .nm-live-stage::before {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(115deg, transparent 20%, rgba(255, 255, 255, 0.035) 50%, transparent 80%);
    }
    .nm-live-stage-icon {
      display: grid;
      place-items: center;
      width: 56px;
      height: 56px;
      margin-bottom: 12px;
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 18px;
      color: #fff;
      background: linear-gradient(135deg, #ff3345, #a51fff);
      box-shadow: 0 8px 24px rgba(229, 9, 20, 0.28);
    }
    .nm-live-stage-icon svg {
      width: 27px;
      height: 27px;
    }
    .nm-live-stage-title {
      position: relative;
      color: #fff;
      font-size: 17px;
      font-weight: 800;
    }
    .nm-live-stage-copy {
      position: relative;
      margin-top: 5px;
      color: #aeb8c6;
      font-size: 12px;
    }
    .nm-live-channel-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
    .nm-live-channel-card {
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 11px;
      border: 1px solid var(--nm-border);
      border-radius: 17px;
      background: var(--nm-card-glass);
      color: var(--nm-text);
      text-align: left;
      cursor: pointer;
      transition: transform 180ms ease, background 180ms ease;
    }
    .nm-live-channel-card:active {
      transform: scale(0.97);
      background: var(--nm-surface-2);
    }
    .nm-live-channel-mark {
      display: grid;
      place-items: center;
      width: 38px;
      height: 38px;
      flex: 0 0 38px;
      border-radius: 13px;
      color: #fff;
      font-size: 13px;
      font-weight: 900;
      background: linear-gradient(135deg, #e50914, #6d28d9);
    }
    .nm-live-channel-copy {
      min-width: 0;
    }
    .nm-live-channel-name {
      overflow: hidden;
      color: var(--nm-text);
      font-size: 12.5px;
      font-weight: 700;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .nm-live-channel-state {
      margin-top: 4px;
      color: var(--nm-subtext);
      font-size: 10px;
      font-weight: 600;
    }

    html.nm-auth-locked,
    html.nm-auth-locked body {
      overflow: hidden !important;
    }
    html.nm-auth-locked body > *:not(#nm-boot-splash) {
      visibility: hidden !important;
      pointer-events: none !important;
    }
    #nm-auth-gate {
      position: fixed;
      inset: 0;
      z-index: 2147483646;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow-y: auto;
      padding: 24px;
      color: #f5f5f7;
      background:
        radial-gradient(circle at 50% 24%, rgba(229, 9, 20, 0.20), transparent 36%),
        radial-gradient(circle at 84% 82%, rgba(96, 35, 142, 0.16), transparent 42%),
        #08090d;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    #nm-auth-gate[hidden] { display: none !important; }
    .hf-auth-card {
      width: min(100%, 390px);
      padding: 30px 24px 26px;
      border: 1px solid rgba(255, 255, 255, 0.11);
      border-radius: 24px;
      background: linear-gradient(145deg, rgba(28, 30, 37, 0.97), rgba(14, 16, 21, 0.98));
      box-shadow: 0 24px 80px rgba(0, 0, 0, 0.42);
      text-align: center;
    }
    .hf-auth-mark {
      display: grid;
      width: 64px;
      height: 64px;
      place-items: center;
      margin: 0 auto 16px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 19px;
      color: #fff;
      font-size: 37px;
      font-weight: 950;
      background: linear-gradient(135deg, #ff3b1f, #e61414 56%, #9a050a);
      box-shadow: 0 12px 36px rgba(229, 9, 20, 0.32);
    }
    .hf-auth-title {
      margin: 0;
      color: #fff;
      font-size: 25px;
      font-weight: 850;
      letter-spacing: -0.04em;
    }
    .hf-auth-copy {
      margin: 8px 0 22px;
      color: #9ba4b2;
      font-size: 13px;
      line-height: 1.5;
    }
    .hf-auth-form { display: grid; gap: 12px; text-align: left; }
    .hf-auth-label {
      display: grid;
      gap: 6px;
      color: #c9ced8;
      font-size: 12px;
      font-weight: 700;
    }
    .hf-auth-input {
      width: 100%;
      min-height: 48px;
      padding: 12px 14px;
      border: 1px solid #343943;
      border-radius: 12px;
      outline: none;
      color: #f5f5f7;
      background: #0b0d11;
      font-size: 15px;
      -webkit-appearance: none;
    }
    .hf-auth-input:focus { border-color: #e73645; box-shadow: 0 0 0 3px rgba(237, 27, 47, 0.14); }
    .hf-auth-submit {
      min-height: 48px;
      margin-top: 4px;
      border: 0;
      border-radius: 12px;
      color: #fff;
      background: linear-gradient(120deg, #fa3343, #cf0c20);
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
    }
    .hf-auth-submit:disabled { opacity: 0.6; cursor: wait; }
    .hf-auth-message {
      min-height: 18px;
      margin: 0;
      color: #ff8791;
      font-size: 12px;
      text-align: center;
    }
    .hf-auth-activate {
      display: inline-block;
      margin-top: 18px;
      color: #ff727d;
      font-size: 13px;
      font-weight: 800;
      text-decoration: none;
    }
    .hf-auth-activate[aria-disabled="true"] { opacity: 0.55; pointer-events: none; }
    .hf-auth-foot {
      margin: 18px 0 0;
      color: #77808e;
      font-size: 11px;
    }
    .nm-profile-auth-row {
      display: flex;
      justify-content: flex-end;
      margin: 16px 0 24px;
    }
    .nm-profile-logout {
      min-height: 42px;
      padding: 0 16px;
      border: 1px solid rgba(237, 27, 47, 0.35);
      border-radius: 12px;
      color: #ff7783;
      background: rgba(237, 27, 47, 0.09);
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
    }

    #nm-boot-splash {
      position: fixed;
      inset: 0;
      z-index: 2147483647;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      color: #f5f5f7;
      background:
        radial-gradient(circle at 50% 44%, rgba(229, 9, 20, 0.22), transparent 36%),
        radial-gradient(circle at 72% 76%, rgba(132, 36, 194, 0.14), transparent 42%),
        #08090d;
      opacity: 1;
      visibility: visible;
      transition: opacity 280ms ease, visibility 0s linear 280ms;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    #nm-boot-splash.nm-boot-splash-exit {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .nm-boot-mark {
      display: grid;
      place-items: center;
      width: 94px;
      height: 94px;
      margin-bottom: 20px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 28px;
      color: #fff;
      font-size: 55px;
      font-weight: 950;
      line-height: 1;
      background: linear-gradient(135deg, #ff3347, #e70d44 56%, #8c22dc);
      box-shadow: 0 14px 46px rgba(229, 9, 20, 0.34);
      animation: nmBootMarkPulse 1.3s ease-in-out infinite alternate;
    }
    .nm-boot-name {
      color: #fff;
      font-size: 22px;
      font-weight: 850;
      letter-spacing: 0.18em;
      text-indent: 0.18em;
    }
    .nm-boot-progress {
      width: 150px;
      height: 3px;
      overflow: hidden;
      margin-top: 34px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.16);
    }
    .nm-boot-progress span {
      display: block;
      width: 42%;
      height: 100%;
      border-radius: inherit;
      background: linear-gradient(90deg, #ff3347, #bb35f0);
      animation: nmBootProgress 1.35s ease-in-out infinite;
    }
    .nm-boot-status {
      margin-top: 14px;
      color: #9ba4b2;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
    }
    @keyframes nmBootMarkPulse {
      from { transform: scale(0.96); filter: brightness(0.9); }
      to { transform: scale(1.04); filter: brightness(1.18); }
    }
    @keyframes nmBootProgress {
      0% { transform: translateX(-115%); }
      100% { transform: translateX(260%); }
    }

    .nm-chevron {
      color: var(--nm-muted);
      display: flex;
      align-items: center;
      margin-left: 8px;
      flex-shrink: 0;
    }

    /* Blue iOS/OneUI style Capsule Switch */
    .nm-switch {
      position: relative;
      display: inline-block;
      width: 54px;
      height: 32px;
      flex-shrink: 0;
      margin-left: 10px;
    }
    .nm-switch input {
      opacity: 0;
      width: 0;
      height: 0;
    }
    .nm-slider {
      position: absolute;
      cursor: pointer;
      inset: 0;
      background-color: var(--nm-switch-off);
      transition: 300ms cubic-bezier(0.16, 1, 0.3, 1);
      border-radius: 999px;
    }
    .nm-slider:before {
      position: absolute;
      content: "";
      height: 24px;
      width: 24px;
      left: 4px;
      bottom: 4px;
      background-color: #ffffff;
      transition: 300ms cubic-bezier(0.16, 1, 0.3, 1);
      border-radius: 50%;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
    }
    .nm-switch input:checked + .nm-slider {
      background-color: var(--nm-switch-on);
      box-shadow: 0 0 14px rgba(47, 124, 246, 0.45);
    }
    .nm-switch input:checked + .nm-slider:before {
      transform: translateX(22px);
    }

    /* Capsule Segmented Bar (Likes, Saved, Video Quality) */
    .nm-capsule-bar {
      display: flex;
      padding: 4px;
      background: var(--nm-card-glass);
      border: 1px solid var(--nm-border);
      border-radius: 999px;
      gap: 4px;
      margin-bottom: 16px;
    }
    .nm-capsule-opt {
      flex: 1;
      text-align: center;
      padding: 10px 12px;
      border-radius: 999px;
      font-size: 14px;
      font-weight: 700;
      color: var(--nm-subtext);
      cursor: pointer;
      transition: all 240ms cubic-bezier(0.16, 1, 0.3, 1);
      user-select: none;
    }
    .nm-capsule-opt.active {
      background: #c81020;
      color: #ffffff;
      box-shadow: 0 4px 14px rgba(200, 16, 32, 0.45);
    }

    /* App Info Hero & Specs */
    .nm-info-hero {
      text-align: center;
      padding: 14px 0 18px 0;
    }
    .nm-app-icon-box {
      width: 88px;
      height: 88px;
      margin: 0 auto 14px auto;
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 0 28px rgba(229, 9, 20, 0.32), 0 8px 20px rgba(0, 0, 0, 0.4);
      border: 1px solid var(--nm-border);
    }
    .nm-app-icon-box img {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
    }
    .nm-info-name {
      font-size: 24px;
      font-weight: 800;
      color: var(--nm-text);
      letter-spacing: -0.3px;
    }
    .nm-info-ver-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-top: 6px;
      flex-wrap: wrap;
    }
    .nm-info-ver-text {
      font-size: 14.5px;
      font-weight: 600;
      color: #e0676b;
    }
    .nm-pill-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--nm-pill-bg);
      border: 1px solid var(--nm-pill-border);
      font-size: 12px;
      font-weight: 600;
      color: var(--nm-subtext);
    }
    .nm-pill-badge.green {
      background: rgba(16, 185, 129, 0.14);
      border-color: rgba(16, 185, 129, 0.35);
      color: #34d399;
    }
    html.nm-theme-light .nm-pill-badge.green {
      color: #059669;
    }

    .nm-spec-icon {
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;
      color: var(--nm-subtext);
      flex-shrink: 0;
    }
    .nm-copy-btn {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--nm-subtext);
      cursor: pointer;
      transition: background 180ms ease;
      flex-shrink: 0;
    }
    .nm-copy-btn:active {
      background: var(--nm-pill-bg);
      color: var(--nm-text);
    }

    /* App Updates Cards & Crimson Button */
    .nm-upd-circle {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid var(--nm-border);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 14px;
      flex-shrink: 0;
    }
    .nm-upd-circle.err {
      width: 44px;
      height: 44px;
      border: 1.8px solid #d97757;
      background: rgba(217, 119, 87, 0.08);
      color: #d97757;
    }
    .nm-upd-circle.ok {
      border-color: rgba(52, 211, 153, 0.35);
      background: rgba(52, 211, 153, 0.12);
      color: #34d399;
    }
    .nm-retry-btn {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.6px;
      color: var(--nm-subtext);
      padding: 8px 10px;
      cursor: pointer;
      border-radius: 8px;
      flex-shrink: 0;
    }
    .nm-retry-btn:active {
      background: var(--nm-pill-bg);
      color: var(--nm-text);
    }
    .nm-upd-action-btn {
      width: 100%;
      margin-top: 22px;
      height: 54px;
      border-radius: 999px;
      border: 1px solid rgba(255, 120, 140, 0.35);
      background: linear-gradient(180deg, #6d0c1f 0%, #9b1030 100%);
      color: #ffffff;
      font-size: 16px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      cursor: pointer;
      box-shadow: 0 8px 26px rgba(155, 16, 48, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.18);
      transition: transform 180ms ease, filter 180ms ease;
    }
    .nm-upd-action-btn:active {
      transform: scale(0.98);
      filter: brightness(1.1);
    }

    /* Radio Items in Advanced */
    .nm-radio-item {
      display: flex;
      align-items: center;
      padding: 16px;
      border-bottom: 1px solid var(--nm-divider);
      cursor: pointer;
    }
    .nm-radio-item:last-child { border-bottom: none; }
    .nm-radio-circle {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 2px solid var(--nm-muted);
      margin-right: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 220ms ease;
      flex-shrink: 0;
    }
    .nm-radio-item.selected .nm-radio-circle {
      border-color: var(--nm-accent);
      background: var(--nm-accent);
      box-shadow: 0 0 10px rgba(229, 9, 20, 0.55);
    }
    .nm-radio-circle:after {
      content: '';
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #fff;
      display: none;
    }
    .nm-radio-item.selected .nm-radio-circle:after { display: block; }

    /* History YouTube-style List & Poster Grid (Likes/Saved) */
    .nm-hist-day {
      font-size: 14px;
      font-weight: 700;
      color: var(--nm-subtext);
      margin: 18px 0 10px 4px;
    }
    .nm-hist-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px;
      border-radius: 14px;
      background: var(--nm-card);
      border: 1px solid var(--nm-border);
      margin-bottom: 10px;
      cursor: pointer;
      transition: transform 160ms ease, background 160ms ease;
    }
    .nm-hist-row:active {
      transform: scale(0.98);
      background: var(--nm-surface-2);
    }
    .nm-hist-thumb {
      width: 132px;
      height: 74px;
      border-radius: 10px;
      object-fit: cover;
      background: var(--nm-surface-2);
      flex-shrink: 0;
    }
    .nm-hist-meta {
      flex: 1;
      min-width: 0;
    }
    .nm-hist-title {
      font-size: 15px;
      font-weight: 700;
      color: var(--nm-text);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-bottom: 4px;
    }
    .nm-hist-sub {
      font-size: 12.5px;
      color: var(--nm-subtext);
    }

    .nm-poster-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }
    @media (min-width: 600px) {
      .nm-poster-grid { grid-template-columns: repeat(4, 1fr); }
    }
    .nm-grid-card {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      background: var(--nm-surface-2);
      border: 1px solid var(--nm-border);
      aspect-ratio: 2 / 3;
      cursor: pointer;
    }
    .nm-grid-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .nm-grid-remove {
      position: absolute;
      top: 6px;
      right: 6px;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.72);
      color: #fff;
      border: 1px solid rgba(255,255,255,0.25);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 700;
      z-index: 2;
    }
    .nm-empty-state {
      text-align: center;
      padding: 48px 20px;
      color: var(--nm-subtext);
    }
    .nm-empty-icon {
      width: 56px;
      height: 56px;
      margin: 0 auto 14px auto;
      border-radius: 50%;
      background: var(--nm-card);
      border: 1px solid var(--nm-border);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--nm-muted);
    }

    /* ==========================================
       7. ANIMATED PROFILE POPUP (BUG 2)
       ========================================== */
    #nm-profile-pop {
      position: fixed;
      inset: 0;
      z-index: 1000050;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    #nm-profile-pop.visible {
      display: flex;
    }
    #nm-profile-backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.58);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      opacity: 0;
      transition: opacity 320ms ease;
    }
    #nm-profile-pop.open #nm-profile-backdrop {
      opacity: 1;
    }
    #nm-profile-card {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 310px;
      padding: 30px 24px 26px 24px;
      border-radius: 26px;
      background: var(--nm-surface);
      border: 1px solid var(--nm-border);
      box-shadow: var(--nm-shadow), 0 0 40px rgba(229, 9, 20, 0.16);
      text-align: center;
      will-change: transform, opacity;
    }
    html.nm-theme-dark #nm-profile-card,
    html.nm-theme-amoled #nm-profile-card {
      background: rgba(24, 24, 30, 0.92);
      backdrop-filter: blur(22px);
    }
    #nm-profile-close {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: var(--nm-pill-bg);
      border: 1px solid var(--nm-pill-border);
      color: var(--nm-subtext);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 16px;
    }
    #nm-profile-title {
      font-size: 19px;
      font-weight: 800;
      color: var(--nm-text);
      line-height: 1.3;
      margin-top: 4px;
    }
    #nm-profile-sub {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 12px;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid rgba(16, 185, 129, 0.35);
      color: #34d399;
      font-size: 12.5px;
      font-weight: 700;
    }
    html.nm-theme-light #nm-profile-sub {
      color: #059669;
    }

    /* ==========================================
       8. DETAILS MODAL REDESIGN (photo_1_2026-11-28_22-11-32.jpg)
       ========================================== */
    #exampleModalScrollable .modal-content {
      overflow: hidden !important;
    }
    #exampleModalScrollable .modal-body {
      overflow-y: auto !important;
      min-height: 0 !important;
    }
    #exampleModalScrollable .modal-header {
      position: relative !important;
      margin-top: 0 !important;
      padding: 10px 10px 0 10px !important;
      height: calc((100vw - 20px) / 1.72) !important;
      max-height: 410px !important;
      border-bottom: none !important;
    }
    #exampleModalScrollable .modal-img {
      border-radius: 18px !important;
      overflow: hidden !important;
      background: #1a1a1e !important;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;
    }
    #exampleModalScrollable .modal-img::after {
      content: "";
      position: absolute;
      left: 0; right: 0; bottom: 0;
      height: 45%;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.72));
      pointer-events: none;
    }
    #exampleModalScrollable .modal-img-poster {
      object-fit: cover !important;
      border-radius: 18px !important;
    }
    #exampleModalScrollable .play-btn-s {
      z-index: 3 !important;
      bottom: 12px !important;
      left: 12px !important;
      background: rgba(15, 15, 18, 0.72) !important;
      backdrop-filter: blur(10px) !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      border-radius: 8px !important;
      padding: 4px 10px !important;
      font-size: 12px !important;
      font-weight: 600 !important;
      color: #fff !important;
    }
    #exampleModalScrollable .btn-close2,
    #exampleModalScrollable .nm-modal-back {
      position: absolute !important;
      top: 22px !important;
      width: 34px !important;
      height: 34px !important;
      border-radius: 50% !important;
      background-color: rgba(20, 20, 24, 0.62) !important;
      backdrop-filter: blur(10px) !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      padding: 0 !important;
      z-index: 5 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      color: #fff !important;
      cursor: pointer !important;
    }
    #exampleModalScrollable .btn-close2 {
      right: 22px !important;
      left: unset !important;
      background-size: 14px auto !important;
    }
    #exampleModalScrollable .nm-modal-back {
      left: 22px !important;
    }
    #exampleModalScrollable .btn-play-trailer {
      position: absolute !important;
      top: 50% !important;
      left: 50% !important;
      right: unset !important;
      transform: translate(-50%, -50%) !important;
      width: 62px !important;
      height: 62px !important;
      padding: 0 !important;
      border-radius: 50% !important;
      background-color: rgba(18, 18, 22, 0.58) !important;
      backdrop-filter: blur(8px) !important;
      border: 2px solid rgba(242, 208, 178, 0.72) !important;
      box-shadow: 0 0 22px rgba(0, 0, 0, 0.5) !important;
      z-index: 4 !important;
    }
    #exampleModalScrollable .modal-body-d {
      padding: 12px 14px 32px 14px !important;
    }
    .nm-type-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 4px;
    }
    .nm-type-n {
      color: #e50914;
      font-weight: 900;
      font-size: 18px;
      line-height: 1;
      font-family: Georgia, serif;
    }
    .nm-type-lbl {
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 2.6px;
      color: var(--nm-subtext);
      text-transform: uppercase;
    }
    #exampleModalScrollable .model-title {
      font-size: 21px !important;
      font-weight: 700 !important;
      color: var(--nm-text) !important;
      margin-bottom: 6px !important;
    }
    #exampleModalScrollable .model-info {
      display: flex !important;
      align-items: center !important;
      flex-wrap: wrap !important;
      gap: 8px !important;
      margin-bottom: 10px !important;
      font-size: 13.5px !important;
    }
    #exampleModalScrollable .model-match {
      color: #22c55e !important;
      font-weight: 700 !important;
      margin-right: 0 !important;
    }
    #exampleModalScrollable .model-year,
    #exampleModalScrollable .model-runtime {
      color: var(--nm-text) !important;
      margin-right: 0 !important;
    }
    #exampleModalScrollable .model-ua {
      background: var(--nm-pill-bg) !important;
      border: 1px solid var(--nm-pill-border) !important;
      color: var(--nm-subtext) !important;
      padding: 2px 6px !important;
      border-radius: 4px !important;
      font-size: 10.5px !important;
      margin-right: 0 !important;
    }
    #exampleModalScrollable .model-hdsd {
      border: 1px solid var(--nm-pill-border) !important;
      color: var(--nm-subtext) !important;
      padding: 1px 6px !important;
      border-radius: 4px !important;
      font-size: 10.5px !important;
      margin-right: 0 !important;
    }
    #exampleModalScrollable #audio_lang {
      margin-bottom: 14px !important;
    }
    #exampleModalScrollable .audio_lang_list a {
      color: var(--nm-subtext) !important;
      font-size: 13px !important;
      padding: 3px 6px !important;
    }
    #exampleModalScrollable .audio_lang_list a.active {
      color: var(--nm-text) !important;
      border-bottom: 1.5px solid #e50914 !important;
    }

    #exampleModalScrollable .model-btn {
      display: flex !important;
      flex-direction: column !important;
      gap: 10px !important;
      margin-bottom: 18px !important;
    }
    #exampleModalScrollable .model-btn-play {
      background: #ffffff !important;
      color: #000000 !important;
      border-radius: 999px !important;
      height: 48px !important;
      font-size: 16px !important;
      font-weight: 700 !important;
      margin-bottom: 0 !important;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25) !important;
    }
    #exampleModalScrollable .model-btn-download {
      background: linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.06)) !important;
      border: 1px solid rgba(255, 255, 255, 0.22) !important;
      backdrop-filter: blur(12px) !important;
      color: #ffffff !important;
      border-radius: 999px !important;
      height: 48px !important;
      font-size: 15.5px !important;
      font-weight: 600 !important;
      margin-bottom: 0 !important;
    }
    #exampleModalScrollable .model-description {
      color: var(--nm-text) !important;
      font-size: 13.5px !important;
      line-height: 1.48 !important;
      font-weight: 400 !important;
      margin-bottom: 8px !important;
    }
    #exampleModalScrollable .casting {
      color: var(--nm-subtext) !important;
      font-size: 12.5px !important;
      margin-bottom: 4px !important;
    }
    #exampleModalScrollable .model-rating-box {
      margin: 16px 0 18px 0 !important;
    }
    #exampleModalScrollable .model-rating-box .btn-main {
      background: transparent !important;
      color: var(--nm-subtext) !important;
      font-weight: 500 !important;
      cursor: pointer !important;
      transition: color 260ms ease !important;
    }
    #exampleModalScrollable .model-rating-box .btn-main .btn:first-child {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      transition: transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1) !important;
    }
    #exampleModalScrollable .model-rating-box .btn-main svg {
      transition: fill 280ms cubic-bezier(0.22, 1, 0.36, 1), stroke 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1) !important;
    }
    @keyframes nm-pop-fill {
      0% { transform: scale(1); }
      40% { transform: scale(1.32); }
      70% { transform: scale(0.92); }
      100% { transform: scale(1); }
    }
    .nm-pop-anim {
      animation: nm-pop-fill 380ms cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    #exampleModalScrollable .model-rating-box .btn-mylist2.nm-saved-on,
    #exampleModalScrollable .model-rating-box .nm-btn-like.nm-liked-on {
      color: #ff2a36 !important;
      font-weight: 700 !important;
    }
    #exampleModalScrollable .model-rating-box .btn-mylist2.nm-saved-on svg path,
    #exampleModalScrollable .model-rating-box .nm-btn-like.nm-liked-on svg path {
      fill: #ff2430 !important;
      stroke: #ff2430 !important;
    }

    /* Capsule Tab Bar in Modal with Smooth Sliding Red Indicator */
    #exampleModalScrollable .model-morethis .model-row {
      position: relative !important;
      overflow: hidden !important;
      display: flex !important;
      align-items: center !important;
      padding: 4px !important;
      background: var(--nm-card) !important;
      border: 1px solid var(--nm-border) !important;
      border-radius: 999px !important;
      backdrop-filter: blur(var(--nm-blur-soft-px, 12px)) !important;
      margin-bottom: 16px !important;
      gap: 4px !important;
    }
    #exampleModalScrollable .nm-modal-tab-pill {
      position: absolute !important;
      top: 4px !important;
      bottom: 4px !important;
      left: 0 !important;
      border-radius: 999px !important;
      background: #b9101a !important;
      box-shadow: 0 4px 14px rgba(185, 16, 26, 0.45) !important;
      z-index: 0 !important;
      pointer-events: none !important;
      will-change: transform, width !important;
      transition: transform 340ms cubic-bezier(0.22, 1, 0.36, 1), width 340ms cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    #exampleModalScrollable .model-morethis .model-col {
      position: relative !important;
      z-index: 1 !important;
      background: transparent !important;
      box-shadow: none !important;
      border: none !important;
      padding: 10px 8px !important;
      border-radius: 999px !important;
      font-size: 13.5px !important;
      font-weight: 600 !important;
      color: var(--nm-subtext) !important;
      transition: color 240ms ease !important;
      white-space: nowrap !important;
    }
    #exampleModalScrollable .model-morethis .model-col.active {
      background: transparent !important;
      color: #ffffff !important;
      border-bottom: none !important;
      box-shadow: none !important;
    }

    /* Season Selector Pill */
    #exampleModalScrollable .model-ep-box .season-box {
      border-radius: 999px !important;
      background-color: var(--nm-card) !important;
      border: 1px solid var(--nm-border) !important;
      color: var(--nm-text) !important;
      padding: 9px 38px 9px 18px !important;
      font-size: 14px !important;
      font-weight: 600 !important;
      margin-bottom: 16px !important;
    }

    /* Episode Rows */
    #exampleModalScrollable .model-episodes-list .ep-solo {
      border-bottom: none !important;
      padding: 8px 4px !important;
      min-height: auto !important;
      border-radius: 12px !important;
      margin-bottom: 6px !important;
    }
    #exampleModalScrollable .model-ep-box .ep-img {
      margin-left: 0 !important;
      border-radius: 10px !important;
      flex-shrink: 0 !important;
    }
    #exampleModalScrollable .model-ep-box .ep-img .ep-poster {
      border: none !important;
      border-radius: 10px !important;
      width: 136px !important;
      max-width: 136px !important;
      height: 78px !important;
      object-fit: cover !important;
    }
    #exampleModalScrollable .ep-title {
      color: var(--nm-text) !important;
      font-size: 14.5px !important;
      font-weight: 600 !important;
    }
    #exampleModalScrollable .ep-duration {
      color: var(--nm-subtext) !important;
      font-size: 12.5px !important;
    }

    /* Light Mode Modal Specifics */
    html.nm-theme-light #exampleModalScrollable .modal-content {
      background-color: #f8f9fa !important;
      color: #111827 !important;
    }
    html.nm-theme-light #exampleModalScrollable .model-btn-play {
      background: #111827 !important;
      color: #ffffff !important;
    }
    html.nm-theme-light #exampleModalScrollable .model-btn-play img {
      filter: invert(1) !important;
    }
    html.nm-theme-light #exampleModalScrollable .model-btn-download {
      background: rgba(15, 23, 42, 0.08) !important;
      border-color: rgba(15, 23, 42, 0.16) !important;
      color: #111827 !important;
    }
    html.nm-theme-light #exampleModalScrollable .model-btn-download img {
      filter: invert(1) !important;
    }
    html.nm-theme-light #exampleModalScrollable .model-rating-box .svg-icon,
    html.nm-theme-light #exampleModalScrollable .model-rating-box svg {
      filter: brightness(0.25) !important;
      color: #374151 !important;
    }
    html.nm-theme-light #exampleModalScrollable .model-rating-box .btn-mylist2.nm-saved-on svg,
    html.nm-theme-light #exampleModalScrollable .model-rating-box .btn-mylist2.nm-saved-on .svg-icon,
    html.nm-theme-light #exampleModalScrollable .model-rating-box .nm-btn-like.nm-liked-on svg,
    html.nm-theme-light #exampleModalScrollable .model-rating-box .nm-btn-like.nm-liked-on .svg-icon {
      filter: none !important;
      color: #e50914 !important;
    }
    html.nm-theme-light #exampleModalScrollable .model-ep-box .season-box {
      background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23111827' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e") !important;
    }
    html.nm-theme-light #exampleModalScrollable .model-table td,
    html.nm-theme-light #exampleModalScrollable .model-table th {
      background-color: #ffffff !important;
      color: #111827 !important;
      border-color: #e5e7eb !important;
    }
    html.nm-theme-light #exampleModalScrollable .model-table th {
      color: #6b7280 !important;
    }

    /* ==========================================
       9. VIDEO PLAYER SETTINGS PANEL (TRANSPARENT BLUR), PORTRAIT PLAYER & ROTATION UX
       ========================================== */
    #player, #player *, #jw, #jw *, .jwplayer, .jwplayer * {
      color-scheme: dark !important;
    }
    #player {
      z-index: 99999 !important;
      background-color: #000000 !important;
      color: #ffffff !important;
    }
    body.nm-player-landscape #player {
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      border-radius: 0 !important;
      z-index: 99999 !important;
    }
    body.nm-player-portrait.nm-player-inline #player {
      position: fixed !important;
      top: var(--nm-inline-top, 10px) !important;
      left: var(--nm-inline-left, 10px) !important;
      right: auto !important;
      bottom: auto !important;
      width: var(--nm-inline-width, calc(100vw - 20px)) !important;
      height: var(--nm-inline-height, calc((100vw - 20px) / 1.72 - 10px)) !important;
      margin: 0 !important;
      border-radius: 18px !important;
      overflow: hidden !important;
      z-index: 3050 !important;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;
      transition: top 260ms cubic-bezier(0.22, 1, 0.36, 1),
                  left 260ms cubic-bezier(0.22, 1, 0.36, 1),
                  width 260ms cubic-bezier(0.22, 1, 0.36, 1),
                  height 260ms cubic-bezier(0.22, 1, 0.36, 1),
                  border-radius 260ms cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    body.nm-player-portrait.nm-player-inline #player .jw-display-icon-container {
      transform: scale(0.82) !important;
    }
    body.nm-player-portrait.nm-player-inline #player .player-next-btn {
      height: 30px !important;
      min-height: 30px !important;
      min-width: auto !important;
      padding: 4px 10px !important;
      font-size: 12px !important;
      border-radius: 6px !important;
    }
    body.nm-player-portrait.nm-player-inline #player .small-pnb {
      display: inline !important;
    }
    body.nm-player-portrait.nm-player-inline #player .big-pnb {
      display: none !important;
    }
    body.nm-player-portrait.nm-player-inline #player #jw-jw-settings-menu.jw-settings-menu {
      width: 68% !important;
      max-width: 280px !important;
      height: calc(100% - 42px) !important;
      max-height: calc(100% - 42px) !important;
    }
    body.nm-player-portrait.nm-player-inline #player .jw-settings-topbar {
      height: 38px !important;
      padding: 0 8px !important;
    }
    body.nm-player-portrait.nm-player-inline #player .jw-settings-topbar-buttons .jw-icon {
      width: 32px !important;
      height: 28px !important;
    }
    body.nm-player-portrait.nm-player-inline #player #jw-jw-settings-menu .jw-settings-submenu button.jw-reset-text.jw-settings-content-item {
      padding: 8px 14px !important;
      min-height: 34px !important;
      font-size: 13px !important;
    }
    body.nm-player-portrait.nm-player-inline #player .jw-controlbar .jw-icon {
      min-width: 28px !important;
    }
    #player .player-box {
      transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1), transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    #player .player-box.nm-rot-anim {
      opacity: 0.72;
      transform: scale(0.975);
    }

    /* Neutralize legacy home.css 90-deg CSS rotation in portrait */
    #player .jw-orientation-portrait video,
    #player .rotate video,
    #player .rotate iframe,
    #player .jw-orientation-portrait .jw-title,
    #player .jw-orientation-portrait .jw-aspect,
    #player .jw-orientation-portrait .jw-display-container,
    #player .jw-orientation-portrait .jw-time-tip,
    #player .jw-orientation-portrait .jw-button-container .jw-icon,
    #player .rotate .jw-title,
    #player .rotate .jw-aspect,
    #player .rotate .jw-display-container,
    #player .rotate .jw-time-tip,
    #player .rotate .jw-button-container .jw-icon {
      transform: none !important;
    }
    #player .jw-orientation-portrait video,
    #player .rotate video,
    #player .rotate iframe {
      width: 100% !important;
      height: 100% !important;
      margin: 0 !important;
    }
    #player .jw-flag-small-player .jw-settings-menu {
      max-height: calc(100% - 56px) !important;
      margin: 0 !important;
    }

    /* Expand / Compress button synced to actual viewport orientation */
    body.nm-player-portrait #player .jw-icon-fullscreen .jw-svg-icon-fullscreen-on {
      display: inline-block !important;
    }
    body.nm-player-portrait #player .jw-icon-fullscreen .jw-svg-icon-fullscreen-off {
      display: none !important;
    }
    body.nm-player-landscape #player .jw-icon-fullscreen .jw-svg-icon-fullscreen-on {
      display: none !important;
    }
    body.nm-player-landscape #player .jw-icon-fullscreen .jw-svg-icon-fullscreen-off {
      display: inline-block !important;
    }

    /* Top-right Close Cross Icon: ONLY shown in Landscape & auto-hides with controls */
    #player .btn-payer-back {
      position: fixed !important;
      top: 16px !important;
      right: 16px !important;
      left: unset !important;
      z-index: 100001 !important;
      transition: opacity 220ms ease, visibility 220ms ease !important;
    }
    @media (orientation: portrait) {
      #player .btn-payer-back {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
      #player #jw-jw-settings-menu.jw-settings-menu {
        width: 82% !important;
        max-width: 340px !important;
        height: calc(100% - 56px) !important;
        max-height: calc(100% - 56px) !important;
      }
      #player .jw-controlbar .jw-icon {
        min-width: 32px !important;
      }
    }
    @media (orientation: landscape) {
      #player .btn-payer-back {
        display: block !important;
        opacity: 1 !important;
        visibility: visible !important;
        pointer-events: auto !important;
      }
      #player .jw-flag-user-inactive.jw-state-playing .btn-payer-back,
      #player .jw-flag-user-inactive.jw-state-buffering .btn-payer-back,
      #player .jw-flag-controls-hidden .btn-payer-back,
      #player:has(#jw-jw-settings-menu[aria-expanded="true"]) .btn-payer-back {
        opacity: 0 !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
    }

    #player .player-bottom-title,
    #player .jw-title-primary,
    #player .jw-title-secondary,
    #player .jw-time-time {
      color: #ffffff !important;
    }
    #player .player-bottom-title span {
      color: #00b600 !important;
    }

    #player, #player #jw, #player .jwplayer {
      overflow: hidden !important;
    }
    #player #jw-jw-settings-menu.jw-settings-menu {
      background: rgba(24, 24, 28, var(--nm-glass-alpha, 0.46)) !important;
      backdrop-filter: blur(var(--nm-blur-px, 22px)) saturate(140%) !important;
      -webkit-backdrop-filter: blur(var(--nm-blur-px, 22px)) saturate(140%) !important;
      border-left: 1px solid rgba(255, 255, 255, 0.12) !important;
      box-shadow: -12px 0 36px rgba(0, 0, 0, 0.55) !important;
      width: 50% !important;
      max-width: 50% !important;
      height: calc(100% - 56px) !important;
      max-height: calc(100% - 56px) !important;
      top: 0 !important;
      right: 0 !important;
      bottom: auto !important;
      border-radius: 0 !important;
      padding: 0 !important;
      display: flex !important;
      flex-direction: column !important;
      overflow: hidden !important;
      opacity: 0 !important;
      visibility: hidden !important;
      pointer-events: none !important;
      transform: translate3d(104%, 0, 0) scale(0.985) !important;
      will-change: transform, opacity !important;
      transition:
        transform 300ms cubic-bezier(0.22, 1, 0.36, 1),
        opacity 220ms cubic-bezier(0.22, 1, 0.36, 1),
        visibility 0s linear 300ms !important;
    }
    #player #jw-jw-settings-menu.jw-settings-menu[aria-expanded="true"] {
      opacity: 1 !important;
      visibility: visible !important;
      pointer-events: auto !important;
      transform: translate3d(0, 0, 0) scale(1) !important;
      transition:
        transform 340ms cubic-bezier(0.16, 1, 0.3, 1),
        opacity 240ms cubic-bezier(0.16, 1, 0.3, 1),
        visibility 0s linear 0s !important;
    }
    #player .jw-settings-topbar {
      position: relative !important;
      z-index: 3 !important;
      flex-shrink: 0 !important;
      background: rgba(14, 14, 18, var(--nm-glass-top-alpha, 0.42)) !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12) !important;
      height: 54px !important;
      padding: 0 12px !important;
      display: flex !important;
      align-items: center !important;
    }
    #player .jw-settings-topbar-buttons {
      position: relative !important;
      width: 100% !important;
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
    }
    #player .jw-settings-topbar-buttons .jw-icon {
      position: relative !important;
      z-index: 1 !important;
      width: 40px !important;
      height: 36px !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      border-radius: 6px !important;
      color: #ffffff !important;
      transition: color 220ms cubic-bezier(0.16, 1, 0.3, 1), transform 180ms cubic-bezier(0.16, 1, 0.3, 1) !important;
    }
    #player .jw-settings-topbar-buttons .jw-icon:active {
      transform: scale(0.92) !important;
    }
    #player .jw-settings-topbar-buttons .jw-icon.jw-settings-close {
      margin-left: auto !important;
    }
    #player .jw-settings-topbar-buttons .jw-icon[aria-expanded="true"] {
      border: 1.5px solid #e0525c !important;
      background: rgba(224, 82, 92, 0.12) !important;
      color: #f48181 !important;
    }
    #player .jw-settings-topbar-buttons .jw-icon[aria-expanded="true"]::after {
      content: "";
      position: absolute;
      left: 3px;
      right: 3px;
      bottom: -9px;
      height: 2.5px;
      background: #e0525c;
      border-radius: 2px;
    }
    #player .nm-jw-tab-indicator {
      position: absolute !important;
      left: 0 !important;
      top: 50% !important;
      border-radius: 6px !important;
      border: 1.5px solid #e0525c !important;
      background: rgba(224, 82, 92, 0.14) !important;
      pointer-events: none !important;
      z-index: 0 !important;
      opacity: 0;
      will-change: transform, width !important;
      transition: transform 290ms cubic-bezier(0.16, 1, 0.3, 1), width 290ms cubic-bezier(0.16, 1, 0.3, 1), opacity 180ms ease !important;
    }
    #player .nm-jw-tab-indicator::after {
      content: "";
      position: absolute;
      left: 3px;
      right: 3px;
      bottom: -9px;
      height: 2.5px;
      background: #e0525c;
      border-radius: 2px;
    }
    body.nm-player-portrait.nm-player-inline #player .nm-jw-tab-indicator::after {
      bottom: -6px;
    }
    #player .jw-settings-topbar-buttons.nm-has-indicator .jw-icon[aria-expanded="true"] {
      border-color: transparent !important;
      background: transparent !important;
    }
    #player .jw-settings-topbar-buttons.nm-has-indicator .jw-icon[aria-expanded="true"]::after {
      display: none !important;
    }
    #player #jw-jw-settings-menu .jw-settings-submenu {
      display: block !important;
      position: absolute !important;
      top: 54px !important;
      left: 0 !important;
      right: 0 !important;
      bottom: 0 !important;
      width: 100% !important;
      height: auto !important;
      max-height: none !important;
      overflow-y: auto !important;
      -webkit-overflow-scrolling: touch !important;
      opacity: 0 !important;
      visibility: hidden !important;
      pointer-events: none !important;
      transform: translate3d(-26px, 0, 0) !important;
      will-change: transform, opacity !important;
      transition:
        transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
        opacity 210ms cubic-bezier(0.22, 1, 0.36, 1),
        visibility 0s linear 280ms !important;
    }
    body.nm-player-portrait.nm-player-inline #player #jw-jw-settings-menu .jw-settings-submenu {
      top: 38px !important;
    }
    #player #jw-jw-settings-menu .jw-settings-submenu.jw-settings-submenu-active ~ .jw-settings-submenu,
    #player #jw-jw-settings-menu .jw-settings-submenu[aria-expanded="true"] ~ .jw-settings-submenu {
      transform: translate3d(26px, 0, 0) !important;
    }
    #player #jw-jw-settings-menu .jw-settings-submenu.jw-settings-submenu-active,
    #player #jw-jw-settings-menu .jw-settings-submenu[aria-expanded="true"] {
      opacity: 1 !important;
      visibility: visible !important;
      pointer-events: auto !important;
      transform: translate3d(0, 0, 0) !important;
      z-index: 2 !important;
      transition:
        transform 300ms cubic-bezier(0.16, 1, 0.3, 1),
        opacity 230ms cubic-bezier(0.16, 1, 0.3, 1),
        visibility 0s linear 0s !important;
    }
    #player .jw-submenu-topbar {
      background: rgba(255, 255, 255, 0.04) !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
      text-align: center !important;
      padding: 4px 0 !important;
    }
    #player .jw-submenu-topbar button.jw-settings-content-item {
      width: 100% !important;
      text-align: center !important;
      text-decoration: underline !important;
      text-underline-offset: 4px !important;
      color: rgba(255, 255, 255, 0.85) !important;
      font-size: 14.5px !important;
      font-weight: 500 !important;
      padding: 12px 16px !important;
      background: transparent !important;
      border: none !important;
    }
    #player #jw-jw-settings-menu .jw-settings-submenu button.jw-reset-text.jw-settings-content-item {
      width: 100% !important;
      padding: 15px 22px 15px 24px !important;
      font-size: 16px !important;
      font-weight: 500 !important;
      color: rgba(255, 255, 255, 0.90) !important;
      background: transparent !important;
      text-align: left !important;
      min-height: 50px !important;
      display: flex !important;
      align-items: center !important;
      border-left: 3px solid transparent !important;
      transition: background 150ms ease !important;
    }
    #player #jw-jw-settings-menu .jw-settings-submenu button.jw-reset-text.jw-settings-content-item:hover {
      background: rgba(255, 255, 255, 0.06) !important;
    }
    #player #jw-jw-settings-menu .jw-settings-submenu button.jw-reset-text.jw-settings-content-item.jw-settings-item-active {
      background: rgba(255, 255, 255, 0.11) !important;
      border-left: 3px solid #e50914 !important;
      color: #46d369 !important;
      font-weight: 700 !important;
    }
    #player .jw-settings-item-active::before {
      content: "\\25B6" !important;
      margin-left: 0 !important;
      margin-right: 12px !important;
      font-size: 11px !important;
      color: #46d369 !important;
    }

    /* Transparent Blur Seasons Popup */
    #nm-season-popup {
      position: fixed;
      inset: 0;
      z-index: 1000060;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    #nm-season-popup.visible {
      display: flex;
    }
    #nm-season-backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.42);
      opacity: 0;
      transition: opacity 240ms ease;
    }
    #nm-season-popup.open #nm-season-backdrop {
      opacity: 1;
    }
    #nm-season-sheet {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 340px;
      max-height: 70vh;
      display: flex;
      flex-direction: column;
      background: rgba(24, 24, 28, var(--nm-glass-alpha, 0.46));
      backdrop-filter: blur(var(--nm-blur-px, 22px)) saturate(140%);
      -webkit-backdrop-filter: blur(var(--nm-blur-px, 22px)) saturate(140%);
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 20px 48px rgba(0, 0, 0, 0.65);
      border-radius: 18px;
      overflow: hidden;
      transform: scale(0.92) translateY(10px);
      opacity: 0;
      transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
    }
    #nm-season-popup.open #nm-season-sheet {
      transform: scale(1) translateY(0);
      opacity: 1;
    }
    .nm-season-topbar {
      background: rgba(14, 14, 18, var(--nm-glass-top-alpha, 0.44));
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      height: 50px;
      padding: 0 14px 0 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .nm-season-top-title {
      font-size: 15px;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: 0.2px;
    }
    .nm-season-close {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .nm-season-list {
      overflow-y: auto;
      padding: 6px 0;
    }
    .nm-season-opt {
      width: 100%;
      padding: 14px 20px;
      font-size: 15.5px;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.90);
      background: transparent;
      border: none;
      border-left: 3px solid transparent;
      text-align: left;
      display: flex;
      align-items: center;
      cursor: pointer;
      transition: background 150ms ease;
    }
    .nm-season-opt:active {
      background: rgba(255, 255, 255, 0.08);
    }
    .nm-season-opt.active {
      background: rgba(255, 255, 255, 0.11);
      border-left: 3px solid #e50914;
      color: #46d369;
      font-weight: 700;
    }
    .nm-season-opt.active::before {
      content: "\\25B6";
      margin-right: 11px;
      font-size: 11px;
      color: #46d369;
    }

    /* System Intensity Slider & Live Media Preview Box */
    .nm-intensity-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 12px;
    }
    .nm-blur-badge {
      display: inline-flex;
      align-items: center;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      background: var(--nm-pill-bg);
      border: 1px solid var(--nm-pill-border);
      color: var(--nm-text);
    }
    .nm-reset-btn {
      padding: 5px 14px;
      border-radius: 999px;
      border: 1px solid rgba(229, 9, 20, 0.4);
      background: rgba(229, 9, 20, 0.14);
      color: #ff4d58;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .nm-reset-btn:active {
      transform: scale(0.95);
    }
    .nm-range-input {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 6px;
      border-radius: 999px;
      background: var(--nm-switch-off);
      outline: none;
      margin: 6px 0 18px 0;
    }
    .nm-range-input::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #ffffff;
      border: 3px solid #2f7cf6;
      box-shadow: 0 2px 10px rgba(47, 124, 246, 0.55);
      cursor: pointer;
    }
    .nm-blur-preview-box {
      position: relative;
      height: 176px;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid var(--nm-border);
      background:
        radial-gradient(circle at 22% 38%, rgba(229, 9, 20, 0.85) 0%, rgba(160, 15, 25, 0.35) 36%, transparent 65%),
        radial-gradient(circle at 72% 28%, rgba(56, 189, 248, 0.55) 0%, transparent 55%),
        radial-gradient(circle at 60% 82%, rgba(168, 85, 247, 0.45) 0%, transparent 55%),
        linear-gradient(135deg, #16181f 0%, #090a0f 100%);
      display: flex;
      align-items: stretch;
    }
    .nm-preview-scene {
      flex: 1;
      padding: 14px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      pointer-events: none;
    }
    .nm-preview-n {
      font-size: 46px;
      font-weight: 900;
      color: #e50914;
      font-family: Georgia, serif;
      line-height: 1;
      text-shadow: 0 4px 18px rgba(229, 9, 20, 0.65);
    }
    .nm-preview-bar {
      width: 85%;
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.25);
      overflow: hidden;
    }
    .nm-preview-bar-fill {
      width: 62%;
      height: 100%;
      background: #e50914;
    }
    .nm-blur-preview-panel {
      width: 54%;
      height: 100%;
      background: rgba(24, 24, 28, var(--nm-glass-alpha, 0.46));
      backdrop-filter: blur(var(--nm-blur-px, 22px)) saturate(140%);
      -webkit-backdrop-filter: blur(var(--nm-blur-px, 22px)) saturate(140%);
      border-left: 1px solid rgba(255, 255, 255, 0.14);
      display: flex;
      flex-direction: column;
    }
    .nm-preview-top {
      height: 36px;
      background: rgba(14, 14, 18, var(--nm-glass-top-alpha, 0.42));
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 10px;
      font-size: 11px;
      font-weight: 700;
      color: #ffffff;
    }
    .nm-preview-cc-badge {
      padding: 2px 6px;
      border-radius: 4px;
      border: 1px solid #e0525c;
      color: #f48181;
      font-size: 10px;
    }
    .nm-preview-row {
      padding: 9px 12px;
      font-size: 12.5px;
      color: rgba(255, 255, 255, 0.88);
    }
    .nm-preview-row.active {
      background: rgba(255, 255, 255, 0.11);
      border-left: 3px solid #e50914;
      color: #46d369;
      font-weight: 700;
    }
    @keyframes nm-shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
    .nm-shake {
      animation: nm-shake 260ms ease;
    }

    /* Branded Toast */
    #nm-toast {
      position: fixed;
      bottom: 92px;
      left: 50%;
      transform: translateX(-50%) translateY(28px);
      background: var(--nm-surface);
      color: var(--nm-text);
      padding: 11px 22px;
      border-radius: 999px;
      border: 1px solid var(--nm-border);
      font-size: 13.5px;
      font-weight: 600;
      box-shadow: var(--nm-shadow);
      z-index: 2000000;
      opacity: 0;
      pointer-events: none;
      transition: all 280ms cubic-bezier(0.16, 1, 0.3, 1);
      white-space: nowrap;
      max-width: 90vw;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    #nm-toast.show {
      transform: translateX(-50%) translateY(0);
      opacity: 1;
    }

    /* Loading Overlay */
    #nm-seamless-loader {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      background: radial-gradient(circle at center, var(--nm-surface) 0%, var(--nm-bg) 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 99999999;
      transition: opacity 600ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .nm-logo-glow {
      width: 72px;
      height: 72px;
      margin-bottom: 24px;
      animation: nm-breathe 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
    @keyframes nm-breathe {
      0%, 100% { transform: scale(1); filter: drop-shadow(0 0 16px rgba(229, 9, 20, 0.5)); }
      50% { transform: scale(1.08); filter: drop-shadow(0 0 32px rgba(229, 9, 20, 0.9)); }
    }
    .nm-progress-bar {
      width: 180px;
      height: 4px;
      background: var(--nm-pill-bg);
      border-radius: 999px;
      overflow: hidden;
      position: relative;
    }
    .nm-progress-fill {
      position: absolute;
      top: 0; left: 0;
      height: 100%;
      width: 40%;
      background: linear-gradient(90deg, #e50914, #ff5e62);
      border-radius: 999px;
      animation: nm-slide 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
    @keyframes nm-slide {
      0% { left: -40%; width: 30%; }
      50% { left: 35%; width: 50%; }
      100% { left: 100%; width: 30%; }
    }
    .nm-loader-text {
      color: var(--nm-text);
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.5px;
      margin-top: 18px;
    }
  `;
  (document.head || document.documentElement).appendChild(styleEl);

  // ==========================================
  // 3. TOAST NOTIFICATION HELPER
  // ==========================================
  function ensureToast() {
    let el = document.getElementById('nm-toast');
    if (!el && document.body) {
      el = document.createElement('div');
      el.id = 'nm-toast';
      document.body.appendChild(el);
    }
    return el;
  }

  function showToast(msg) {
    if (window.NetMirrorNative && window.NetMirrorNative.showToast) {
      window.NetMirrorNative.showToast(msg);
      return;
    }
    const el = ensureToast();
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(function () {
      el.classList.remove('show');
    }, 2500);
  }

  // ==========================================
  // 4. SVG ICONS & SHARED HELPERS
  // ==========================================
  const ICONS = {
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>',
    chevLeft: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    chevRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
    dots: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
    libraryHub: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="nonzero" d="M13.96,6.5392C13.546,6.5392 13.21,6.2032 13.21,5.7892C13.21,5.3752 13.546,5.0392 13.96,5.0392L18.816,5.0392C19.23,5.0392 19.566,5.3752 19.566,5.7892C19.566,6.2032 19.23,6.5392 18.816,6.5392ZM13.96,10.8392C13.546,10.8392 13.21,10.5032 13.21,10.0892C13.21,9.6752 13.546,9.3392 13.96,9.3392L18.816,9.3392C19.23,9.3392 19.566,9.6752 19.566,10.0892C19.566,10.5032 19.23,10.8392 18.816,10.8392ZM4.65,15.1392C4.236,15.1392 3.9,14.8042 3.9,14.3892C3.9,13.9752 4.236,13.6392 4.65,13.6392L19.15,13.6392C19.564,13.6392 19.9,13.9752 19.9,14.3892C19.9,14.8042 19.564,15.1392 19.15,15.1392ZM4.65,19.4392C4.236,19.4392 3.9,19.1042 3.9,18.6892C3.9,18.2752 4.236,17.9392 4.65,17.9392L19.15,17.9392C19.564,17.9392 19.9,18.2752 19.9,18.6892C19.9,19.1042 19.564,19.4392 19.15,19.4392Z"/><path fill-rule="evenodd" d="M5.96,11.1L8.96,11.1C9.926,11.1 10.71,10.316 10.71,9.35L10.71,6.35C10.71,5.383 9.926,4.6 8.96,4.6L5.96,4.6C4.993,4.6 4.21,5.383 4.21,6.35L4.21,9.35C4.21,10.316 4.993,11.1 5.96,11.1"/></svg>',
    history: '<svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M15.005,12.456L12.196,12.456C11.508,12.456 10.946,11.894 10.946,11.206L10.946,7.456C10.946,7.042 11.282,6.706 11.696,6.706C12.111,6.706 12.446,7.042 12.446,7.456L12.446,10.956L15.005,10.956C15.419,10.956 15.755,11.292 15.755,11.706C15.755,12.12 15.419,12.456 15.005,12.456M12,3.625C7.382,3.625 3.625,7.382 3.625,12C3.625,16.618 7.382,20.375 12,20.375C16.618,20.375 20.375,16.618 20.375,12C20.375,7.382 16.618,3.625 12,3.625"/></svg>',
    likes: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M10.6505,18.8783C11.4275,19.5403 12.5725,19.5403 13.3505,18.8783C15.1965,17.3053 18.4085,14.4672 19.5385,12.8872C19.6415,12.7413 19.9345,12.3022 19.9345,12.3022C20.3795,11.5352 20.6355,10.6322 20.6355,9.6643C20.6355,6.8812 18.5095,4.6252 15.8855,4.6252C14.2795,4.6252 12.8595,5.4722 12.0005,6.7692C11.1405,5.4722 9.7205,4.6252 8.1135,4.6252C5.4905,4.6252 3.3645,6.8812 3.3645,9.6643C3.3645,10.6322 3.6225,11.5352 4.0665,12.3022C4.0665,12.3022 4.3585,12.7413 4.4625,12.8872C5.5915,14.4672 8.8035,17.3053 10.6505,18.8783"/></svg>',
    saved: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M15.881,9.2941L14.259,10.9801C14.211,11.0291 14.173,11.1471 14.183,11.2151L14.518,13.5951C14.535,13.7171 14.496,13.7921 14.459,13.8351C14.413,13.8881 14.347,13.9161 14.275,13.9161C14.225,13.9161 14.171,13.9021 14.118,13.8731L12.09,12.7781C12.037,12.7491 11.913,12.7481 11.86,12.7761L9.817,13.8451C9.689,13.9111 9.555,13.8931 9.478,13.8021C9.426,13.7421 9.406,13.6561 9.421,13.5611L9.788,11.1861C9.798,11.1161 9.762,10.9991 9.715,10.9481L8.116,9.2421C8.035,9.1551 8.006,9.0511 8.039,8.9551C8.071,8.8601 8.156,8.7951 8.274,8.7751L10.525,8.3981C10.591,8.3881 10.687,8.3171 10.717,8.2561L11.777,6.1281C11.831,6.0201 11.918,5.9581 12.019,5.9581C12.119,5.9581 12.208,6.0211 12.261,6.1311L13.292,8.2731C13.321,8.3351 13.416,8.4061 13.483,8.4191L15.729,8.8251C15.846,8.8461 15.931,8.9131 15.962,9.0091C15.993,9.1041 15.963,9.2081 15.881,9.2941M16.332,3.1731L7.667,3.1731C6.263,3.1731 5.125,4.2591 5.125,5.5991L5.125,19.8251C5.125,20.6201 6.006,21.0971 6.672,20.6621L11.726,17.5251C11.892,17.4161 12.107,17.4161 12.273,17.5251L17.328,20.6621C17.993,21.0971 18.875,20.6201 18.875,19.8251L18.875,5.5991C18.875,4.2591 17.736,3.1731 16.332,3.1731"/></svg>',
    appearanceHub: '<svg width="24" height="24" viewBox="8 8 20 20" fill="currentColor"><path d="M18.0001,22.7688C18.3106,22.7688 18.5626,23.0208 18.5626,23.3313L18.5626,24.4691C18.5626,24.7803 18.3106,25.0315 18.0001,25.0315C17.6896,25.0315 17.4376,24.7803 17.4376,24.4691L17.4376,23.3313C17.4376,23.0208 17.6896,22.7688 18.0001,22.7688ZM13.8327,21.3721C14.0525,21.1523 14.4087,21.1523 14.6285,21.3721C14.8482,21.5918 14.8482,21.9481 14.6285,22.1678L13.8237,22.9726C13.7142,23.0821 13.5695,23.1376 13.4262,23.1376C13.2822,23.1376 13.1382,23.0821 13.0287,22.9726C12.809,22.7528 12.809,22.3966 13.0287,22.1768ZM21.3719,21.3721C21.5917,21.1523 21.9479,21.1523 22.1677,21.3721L22.9717,22.1768C23.1914,22.3966 23.1914,22.7528 22.9717,22.9726C22.8622,23.0821 22.7182,23.1376 22.5742,23.1376C22.4309,23.1376 22.2862,23.0821 22.1767,22.9726L21.3719,22.1678C21.1522,21.9481 21.1522,21.5918 21.3719,21.3721ZM15.7535,15.7214C17.0165,14.4584 19.0655,14.4584 20.3285,15.7214C21.5915,16.9844 21.5915,19.0334 20.3285,20.2964C19.0655,21.5587 17.0173,21.5587 15.7535,20.2964C14.4913,19.0334 14.4913,16.9844 15.7535,15.7214ZM12.6696,17.4375C12.9801,17.4375 13.2321,17.6895 13.2321,18C13.2321,18.3112 12.9801,18.5625 12.6696,18.5625L11.5311,18.5625C11.2206,18.5625 10.9686,18.3112 10.9686,18C10.9686,17.6895 11.2206,17.4375 11.5311,17.4375ZM24.4689,17.4375C24.7794,17.4375 25.0314,17.6895 25.0314,18C25.0314,18.3112 24.7794,18.5625 24.4689,18.5625L23.3312,18.5625C23.0199,18.5625 22.7687,18.3112 22.7687,18C22.7687,17.6895 23.0199,17.4375 23.3312,17.4375ZM22.1764,13.028C22.3962,12.809 22.7524,12.809 22.9722,13.028C23.1919,13.2477 23.1919,13.604 22.9722,13.8237L22.1674,14.6285C22.0579,14.7387 21.9132,14.7934 21.77,14.7934C21.6259,14.7934 21.4819,14.7387 21.3724,14.6285C21.1527,14.4087 21.1527,14.0532 21.3724,13.8335ZM13.0282,13.0283C13.2479,12.8086 13.6042,12.8086 13.8239,13.0283L14.6279,13.8331C14.8477,14.0528 14.8477,14.4091 14.6279,14.6288C14.5184,14.7383 14.3744,14.7938 14.2304,14.7938C14.0872,14.7938 13.9424,14.7383 13.8329,14.6288L13.0282,13.8241C12.8084,13.6043 12.8084,13.2481 13.0282,13.0283ZM18.0001,10.9684C18.3106,10.9684 18.5626,11.2204 18.5626,11.531L18.5626,12.6694C18.5626,12.9799 18.3106,13.2319 18.0001,13.2319C17.6896,13.2319 17.4376,12.9799 17.4376,12.6694L17.4376,11.531C17.4376,11.2204 17.6896,10.9684 18.0001,10.9684Z"/></svg>',
    appearance: '<svg width="22" height="22" viewBox="-2 -2 24 24" fill="currentColor"><path d="M10,20 C4.49,20 0,15.51 0,10 C0,4.49 4.49,0 10,0 C15.51,0 20,4.04 20,9 C20,12.31 17.31,15 14,15 L12.23,15 C11.95,15 11.73,15.22 11.73,15.5 C11.73,15.62 11.78,15.73 11.86,15.83 C12.27,16.3 12.5,16.89 12.5,17.5 C12.5,18.88 11.38,20 10,20 Z M10,2 C5.59,2 2,5.59 2,10 C2,14.41 5.59,18 10,18 C10.28,18 10.5,17.78 10.5,17.5 C10.5,17.34 10.42,17.22 10.36,17.15 C9.95,16.69 9.73,16.1 9.73,15.5 C9.73,14.12 10.85,13 12.23,13 L14,13 C16.21,13 18,11.21 18,9 C18,5.14 14.41,2 10,2 Z M4.5,11 C5.33,11 6,10.33 6,9.5 C6,8.67 5.33,8 4.5,8 C3.67,8 3,8.67 3,9.5 C3,10.33 3.67,11 4.5,11 Z M7.5,7 C8.33,7 9,6.33 9,5.5 C9,4.67 8.33,4 7.5,4 C6.67,4 6,4.67 6,5.5 C6,6.33 6.67,7 7.5,7 Z M12.5,7 C13.33,7 14,6.33 14,5.5 C14,4.67 13.33,4 12.5,4 C11.67,4 11,4.67 11,5.5 C11,6.33 11.67,7 12.5,7 Z M15.5,11 C16.33,11 17,10.33 17,9.5 C17,8.67 16.33,8 15.5,8 C14.67,8 14,8.67 14,9.5 C14,10.33 14.67,11 15.5,11 Z"/></svg>',
    quality: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path fill="currentColor" d="M17.747 1.545C17.819 1.325 18.13 1.325 18.203 1.545L19.096 4.215L20.967 5.11C21.149 5.197 21.15 5.457 20.968 5.544L19.099 6.441L18.21 9.117C18.138 9.336 17.826 9.336 17.754 9.117L16.859 6.443L14.991 5.55C14.808 5.463 14.808 5.203 14.99 5.116L16.858 4.218L17.747 1.545ZM21.447 6.421C21.494 6.278 21.697 6.278 21.745 6.421L22.328 8.165L23.55 8.749C23.668 8.806 23.668 8.975 23.551 9.032L22.33 9.618L21.75 11.365C21.702 11.508 21.499 11.508 21.452 11.365L20.867 9.62L19.649 9.036C19.529 8.979 19.529 8.81 19.648 8.753L20.867 8.168L21.447 6.421Z"/><path stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" d="M20.005 12.304L20.01 17.489C20.011 18.864 18.887 19.99 17.512 19.991L6.513 20.002C5.138 20.003 4.012 18.879 4.011 17.504L4 6.504C3.999 5.129 5.122 4.003 6.497 4.002L12.86 3.995M14.804 12.198L10.533 14.967C10.421 15.041 10.306 15.077 10.191 15.077C9.936 15.077 9.678 14.88 9.678 14.501L9.672 8.904C9.672 8.525 9.929 8.327 10.184 8.327C10.3 8.327 10.415 8.363 10.526 8.435L14.803 11.197C14.989 11.318 15.095 11.499 15.095 11.697C15.095 11.895 14.99 12.077 14.804 12.198Z"/></svg>',
    info: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M11 7h2v2h-2V7zm0 4h2v6h-2v-6z"/></svg>',
    updates: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-15.5-6.36L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 15.5 6.36L21 16"/><path d="M16 16h5v5"/></svg>',
    bolt: '<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"/></svg>',
    beta: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v5.4L5.2 17.6A2.2 2.2 0 0 0 7.1 21h9.8a2.2 2.2 0 0 0 1.9-3.4L14 8.4V3"/><path d="M7.5 15h9"/></svg>',
    blur: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>',
    heart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    bookmark: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    pkg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    android: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7H5z"/><path d="M7 10a5 5 0 0 1 10 0"/><path d="M8 5l-1.5-2M16 5l1.5-2"/></svg>',
    cpu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    speed: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
    lock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    copy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    alert: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="7" x2="12" y2="13"/><circle cx="12" cy="17" r="1" fill="currentColor"/></svg>'
  };

  // ==========================================
  // 5. STARTUP AD BYPASS & HANDSHAKE
  // ==========================================
  function checkAndBypassAd() {
    const isUnverified = document.body && (
      document.body.hasAttribute('data-addhash') ||
      document.querySelector('.open-support') ||
      document.querySelector('.info2')
    ) && !document.querySelector('.tray-container, .bottom-navigation-container');

    if (!isUnverified) return;

    if (!document.getElementById('nm-seamless-loader')) {
      const loader = document.createElement('div');
      loader.id = 'nm-seamless-loader';
      loader.innerHTML = `
        <svg class="nm-logo-glow" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="hf-loader-gradient" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff243b"/><stop offset=".56" stop-color="#ed174f"/><stop offset="1" stop-color="#a331ff"/></linearGradient></defs>
          <path d="M29 16V84M71 16V84M29 50H71" stroke="url(#hf-loader-gradient)" stroke-width="12" stroke-linecap="square"/>
        </svg>
        <div class="nm-progress-bar"><div class="nm-progress-fill"></div></div>
        <div class="nm-loader-text">Loading Harry Flix v${NM_VERSION}</div>
      `;
      document.body.appendChild(loader);
    }

    const addhash = document.body.getAttribute('data-addhash');
    if (!addhash) return;

    const userverUrl = 'https://userver.net52.cc/?ffr455=' + encodeURIComponent(addhash) + '&a=y&t=' + Math.random();
    fetch(userverUrl, { mode: 'no-cors' }).catch(function () {});

    const ifr = document.createElement('iframe');
    ifr.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0.01;bottom:-999px;pointer-events:none;';
    ifr.src = userverUrl;
    document.body.appendChild(ifr);

    let attempts = 0;
    const poller = setInterval(function () {
      attempts++;
      fetch('/mobile/verify2.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'X-Requested-With': 'XMLHttpRequest'
        },
        body: 'verify=' + encodeURIComponent(addhash)
      })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.statusup === 'All Done') {
          clearInterval(poller);
          location.reload();
        }
      })
      .catch(function () {});

      if (attempts >= 25) {
        clearInterval(poller);
        location.reload();
      }
    }, 2000);
  }

  // ==========================================
  // 6. PROFILE POPUP (BUG 2 - ICON-ORIGIN ANIMATED)
  // ==========================================
  let profileAnimLock = false;

  function createProfilePopupDOM() {
    if (!document.body || document.getElementById('nm-profile-pop')) return;
    const pop = document.createElement('div');
    pop.id = 'nm-profile-pop';
    pop.innerHTML = `
      <div id="nm-profile-backdrop"></div>
      <div id="nm-profile-card">
        <button type="button" id="nm-profile-close" aria-label="Close">✕</button>
        <div class="nm-app-icon-box" style="width:82px;height:82px;border-radius:20px;margin-bottom:16px;">
          <img src="${NM_HARRY_FLIX_ICON_URI}" alt="Harry Flix" />
        </div>
        <div id="nm-profile-title">Harry Flix Activated Successfully</div>
        <div id="nm-profile-sub">✓ Active • v${NM_VERSION} (${NM_CHANNEL})</div>
      </div>
    `;
    document.body.appendChild(pop);
    document.getElementById('nm-profile-backdrop').addEventListener('click', closeProfilePopup);
    document.getElementById('nm-profile-close').addEventListener('click', closeProfilePopup);
  }

  function getAccountOriginDelta(card) {
    const icon = document.querySelector('.account .profile-icon') || document.querySelector('.account');
    if (!icon || !card) return { dx: 120, dy: -260 };
    const ir = icon.getBoundingClientRect();
    const cr = card.getBoundingClientRect();
    const ix = ir.left + ir.width / 2;
    const iy = ir.top + ir.height / 2;
    const cx = cr.left + cr.width / 2;
    const cy = cr.top + cr.height / 2;
    return { dx: Math.round(ix - cx), dy: Math.round(iy - cy) };
  }

  function openProfilePopup() {
    if (profileAnimLock) return;
    createProfilePopupDOM();
    const pop = document.getElementById('nm-profile-pop');
    const card = document.getElementById('nm-profile-card');
    if (!pop || !card) return;
    if (pop.classList.contains('open')) return;

    profileAnimLock = true;
    card.style.transition = 'none';
    card.style.transform = 'translate(0px, 0px) scale(1)';
    card.style.opacity = '0';
    pop.classList.add('visible');

    const d = getAccountOriginDelta(card);
    card.style.transform = 'translate(' + d.dx + 'px, ' + d.dy + 'px) scale(0.06)';
    void card.offsetHeight;

    requestAnimationFrame(function () {
      pop.classList.add('open');
      card.style.transition = 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease';
      card.style.transform = 'translate(0px, 0px) scale(1)';
      card.style.opacity = '1';
      setTimeout(function () { profileAnimLock = false; }, 430);
    });
  }

  function closeProfilePopup() {
    const pop = document.getElementById('nm-profile-pop');
    const card = document.getElementById('nm-profile-card');
    if (!pop || !pop.classList.contains('visible')) return;
    if (profileAnimLock && !pop.classList.contains('open')) return;

    profileAnimLock = true;
    const d = getAccountOriginDelta(card);
    pop.classList.remove('open');
    card.style.transition = 'transform 340ms cubic-bezier(0.4, 0, 0.2, 1), opacity 260ms ease';
    card.style.transform = 'translate(' + d.dx + 'px, ' + d.dy + 'px) scale(0.06)';
    card.style.opacity = '0';

    let finished = false;
    function cleanup() {
      if (finished) return;
      finished = true;
      pop.classList.remove('visible');
      pop.classList.remove('open');
      card.style.transition = 'none';
      card.style.transform = 'translate(0px, 0px) scale(1)';
      card.style.opacity = '0';
      profileAnimLock = false;
    }
    card.addEventListener('transitionend', cleanup, { once: true });
    setTimeout(cleanup, 380);
  }

  function openProfileScreen() {
    if (window.__NM_LIVE_TV_OPEN__) {
      closeLiveTVScreen();
    }
    createSettingsDOM();
    const profileScreen = document.getElementById('nm-settings-screen');
    if (!profileScreen) return;
    profileScreen.classList.add('active');
    window.__NM_SETTINGS_OPEN__ = true;
    updateDockIndicator(4);
  }

  function setupProfileClickHook() {
    if (window.__NM_PROFILE_HOOKED__) return;
    window.__NM_PROFILE_HOOKED__ = true;
    document.addEventListener('click', function (e) {
      const acc = e.target.closest('.account');
      if (!acc) return;
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
      openProfileScreen();
    }, true);
  }

  // ==========================================
  // 7. SETTINGS SCREENS CREATION & LOGIC
  // ==========================================
  function parseSemver(tag) {
    const m = String(tag || '').replace(/^v/i, '').match(/(\d+)\.(\d+)\.(\d+)/);
    if (!m) return [0, 0, 0];
    return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
  }

  function compareSemver(a, b) {
    const pa = parseSemver(a);
    const pb = parseSemver(b);
    for (let i = 0; i < 3; i++) {
      if (pa[i] > pb[i]) return 1;
      if (pa[i] < pb[i]) return -1;
    }
    return 0;
  }

  function formatLastChecked(ts) {
    if (!ts) return 'Never checked';
    const d = new Date(ts);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    const timeStr = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    return (isToday ? 'Today, ' : d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ', ') + timeStr;
  }

  function formatDayHeading(ts) {
    const d = new Date(ts);
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const diffDays = Math.round((todayStart - dayStart) / DAY_MS);
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    return d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function openItemFromLibrary(item) {
    if (!item || !item.id) return;
    if (typeof window.__NM_CLOSE_SETTINGS__ === 'function') {
      window.__NM_CLOSE_SETTINGS__();
    }
    if (typeof window.set_model_post === 'function') {
      window.set_model_post(item.id);
    } else {
      const el = document.querySelector('.post-data[data-post="' + item.id + '"]');
      if (el) el.click();
    }
  }

  function renderHistoryList() {
    const container = document.getElementById('nm-history-list');
    if (!container) return;
    const items = NMLibrary.getHistory();
    if (!items.length) {
      container.innerHTML = `
        <div class="nm-empty-state">
          <div class="nm-empty-icon">${ICONS.history}</div>
          <div style="font-size:16px;font-weight:700;color:var(--nm-text);margin-bottom:6px;">No Watch History Yet</div>
          <div style="font-size:13px;">Movies and series you watch will appear here for up to 15 days.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = '';
    let lastDay = '';
    items.forEach(function (it) {
      const dayLabel = formatDayHeading(it.ts);
      if (dayLabel !== lastDay) {
        lastDay = dayLabel;
        const h = document.createElement('div');
        h.className = 'nm-hist-day';
        h.textContent = dayLabel;
        container.appendChild(h);
      }
      const row = document.createElement('div');
      row.className = 'nm-hist-row';
      const typeLabel = it.type === 'series' ? 'Series' : 'Movie';
      const extraPart = it.extra ? ' • ' + escapeHtml(it.extra) : '';
      const timeStr = new Date(it.ts).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      row.innerHTML = `
        <img class="nm-hist-thumb" src="${escapeHtml(it.poster)}" loading="lazy" alt="" onerror="this.src='${escapeHtml(it.vPoster)}'">
        <div class="nm-hist-meta">
          <div class="nm-hist-title">${escapeHtml(it.title)}</div>
          <div class="nm-hist-sub">${typeLabel}${extraPart} • ${timeStr}</div>
        </div>
        <div class="nm-chevron">${ICONS.chevRight}</div>
      `;
      row.addEventListener('click', function () {
        openItemFromLibrary(it);
      });
      container.appendChild(row);
    });
  }

  function renderCategoryGrid(containerId, list, emptyTitle, emptyDesc, isSaved) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (!list.length) {
      container.innerHTML = `
        <div class="nm-empty-state">
          <div class="nm-empty-icon">${isSaved ? ICONS.saved : ICONS.likes}</div>
          <div style="font-size:16px;font-weight:700;color:var(--nm-text);margin-bottom:6px;">${emptyTitle}</div>
          <div style="font-size:13px;">${emptyDesc}</div>
        </div>
      `;
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'nm-poster-grid';
    list.forEach(function (it) {
      const card = document.createElement('div');
      card.className = 'nm-grid-card';
      card.innerHTML = `
        <img src="${escapeHtml(it.vPoster || it.poster)}" alt="${escapeHtml(it.title)}" loading="lazy" onerror="this.src='${escapeHtml(it.poster)}'">
        <button type="button" class="nm-grid-remove" aria-label="Remove">✕</button>
      `;
      card.querySelector('.nm-grid-remove').addEventListener('click', function (e) {
        e.stopPropagation();
        if (isSaved) {
          NMLibrary.removeSaved(it.id);
          showToast('Removed from Saved');
          renderSavedGrid(window.__NM_SAVED_TAB__ || 'series');
        } else {
          NMLibrary.unlike(it.id);
          showToast('Removed from Likes');
          renderLikesGrid(window.__NM_LIKES_TAB__ || 'series');
        }
        syncModalMyListState();
      });
      card.addEventListener('click', function () {
        openItemFromLibrary(it);
      });
      grid.appendChild(card);
    });
    container.innerHTML = '';
    container.appendChild(grid);
  }

  function renderLikesGrid(cat) {
    window.__NM_LIKES_TAB__ = cat || 'series';
    const tab = window.__NM_LIKES_TAB__;
    document.querySelectorAll('#nm-likes-tabs .nm-capsule-opt').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-cat') === tab);
    });
    const list = NMLibrary.getLikes(tab);
    renderCategoryGrid(
      'nm-likes-grid',
      list,
      'No Liked ' + (tab === 'series' ? 'Series' : 'Movies') + ' Yet',
      'Tap "Like" inside any movie or series to add it here.',
      false
    );
  }

  function renderSavedGrid(cat) {
    window.__NM_SAVED_TAB__ = cat || 'series';
    const tab = window.__NM_SAVED_TAB__;
    document.querySelectorAll('#nm-saved-tabs .nm-capsule-opt').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-cat') === tab);
    });
    const list = NMLibrary.getSaved(tab);
    renderCategoryGrid(
      'nm-saved-grid',
      list,
      'No Saved ' + (tab === 'series' ? 'Series' : 'Movies') + ' Yet',
      'Tap "Save" inside any movie or series to save it here.',
      true
    );
  }

  function syncAppearanceUI(animate) {
    const st = applyThemeClasses(animate === true);
    const darkRow = document.getElementById('nm-dark-row');
    const darkCb = document.getElementById('nm-dark-checkbox');
    const followCb = document.getElementById('nm-follow-sys-checkbox');
    const amoledCb = document.getElementById('nm-amoled-checkbox');
    const darkSub = document.getElementById('nm-dark-status');
    const followSub = document.getElementById('nm-follow-sys-status');
    const amoledSub = document.getElementById('nm-amoled-status');

    if (darkCb) {
      darkCb.checked = st.dark;
      darkCb.disabled = st.followSystem;
    }
    if (darkRow) {
      darkRow.classList.toggle('nm-disabled', st.followSystem);
    }
    if (followCb) followCb.checked = st.followSystem;
    if (amoledCb) amoledCb.checked = st.amoled;

    if (darkSub) {
      if (st.followSystem) {
        darkSub.textContent = 'Managed by system (' + (st.dark ? 'Dark' : 'Light') + ')';
      } else if (st.dark) {
        darkSub.textContent = st.effectiveAmoled ? 'Enabled (AMOLED active)' : 'Grey dark mode enabled';
      } else {
        darkSub.textContent = 'Light mode active';
      }
    }
    if (followSub) {
      followSub.textContent = st.followSystem
        ? 'Matching device theme (' + (st.systemDark ? 'Dark' : 'Light') + ')'
        : 'Follow your device Dark/Light theme';
    }
    if (amoledSub) {
      if (st.effectiveAmoled) {
        amoledSub.textContent = 'Pure #000000 OLED black active';
      } else if (st.amoled && !st.dark) {
        amoledSub.textContent = 'Enabled (applies when Dark Mode is active)';
      } else {
        amoledSub.textContent = 'Switch on for pure black OLED theme';
      }
    }
  }

  function setupSystemThemeWatcher() {
    if (window.__NM_SYS_THEME_WATCHED__) return;
    window.__NM_SYS_THEME_WATCHED__ = true;

    let lastSys = getSystemIsDark();
    function checkSysChange() {
      const follow = localStorage.getItem('nm_theme_follow_system') === '1';
      if (!follow) {
        lastSys = getSystemIsDark();
        return;
      }
      const curSys = getSystemIsDark();
      if (curSys !== lastSys) {
        lastSys = curSys;
        syncAppearanceUI(true);
      } else {
        applyThemeClasses(false);
      }
    }

    try {
      if (window.matchMedia) {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        if (mq && typeof mq.addEventListener === 'function') {
          mq.addEventListener('change', checkSysChange);
        } else if (mq && typeof mq.addListener === 'function') {
          mq.addListener(checkSysChange);
        }
      }
    } catch (e) {}

    window.addEventListener('focus', checkSysChange);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) checkSysChange();
    });
    setInterval(checkSysChange, 1500);
  }

  function syncVideoQualityUI() {
    const q = getPreferredQuality();
    document.querySelectorAll('#nm-vq-tabs .nm-capsule-opt').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-q') === q);
    });
    const sub = document.getElementById('nm-vq-main-sub');
    if (sub) {
      sub.textContent = 'Default playback: ' + q.charAt(0).toUpperCase() + q.slice(1);
    }
  }

  function createSettingsDOM() {
    if (!document.body || document.getElementById('nm-settings-screen')) return;

    const isHdOn = document.cookie.indexOf('hd=on') !== -1;
    const apkSize = (window.NetMirrorNative && window.NetMirrorNative.getApkSizeMb)
      ? window.NetMirrorNative.getApkSizeMb()
      : '';
    const sizeText = apkSize ? ' • ' + apkSize : '';

    // Profile screen keeps the existing settings controls underneath the account summary.
    const settingsDiv = document.createElement('div');
    settingsDiv.id = 'nm-settings-screen';
    settingsDiv.innerHTML = `
      <div class="nm-settings-topbar">
        <div class="nm-settings-title-lg">Profile</div>
        <button type="button" class="nm-top-icon-btn" id="nm-settings-search-btn" aria-label="Search Profile and Settings">${ICONS.search}</button>
      </div>
      <div class="nm-search-bar-wrap" id="nm-settings-search-wrap">
        <input type="search" class="nm-search-input" id="nm-settings-search-input" placeholder="Search profile and settings...">
      </div>
      <div class="nm-content" id="nm-settings-content">
        <div class="nm-profile-summary">
          <div class="nm-profile-avatar" aria-hidden="true">H</div>
          <div class="nm-item-text">
            <div class="nm-item-title">Harry Flix</div>
            <div class="nm-item-subtitle">Guest profile · Account sign-in is not connected</div>
          </div>
          <span class="nm-pill-badge">Guest</span>
        </div>

        <div class="nm-section-title" data-sec="plan">My Plan</div>
        <div class="nm-profile-plan-card" data-sec="plan">
          <div class="nm-profile-plan-head">
            <span class="nm-profile-plan-label">Subscription</span>
            <span class="nm-pill-badge">Not connected</span>
          </div>
          <div class="nm-profile-plan-name">Plan details will appear here</div>
          <div class="nm-profile-metrics">
            <div class="nm-profile-stat">
              <span class="nm-profile-stat-label">Current plan</span>
              <span class="nm-profile-stat-value">—</span>
            </div>
            <div class="nm-profile-stat">
              <span class="nm-profile-stat-label">Expires</span>
              <span class="nm-profile-stat-value">—</span>
            </div>
          </div>
        </div>
        <div class="nm-profile-auth-row">
          <button type="button" class="nm-profile-logout" id="nm-profile-logout">Log out</button>
        </div>

        <div class="nm-section-title" data-sec="downloads">Downloads</div>
        <div class="nm-profile-empty" data-sec="downloads">
          <div class="nm-profile-empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 3v12" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 19h14" />
            </svg>
          </div>
          <div>
            <div class="nm-profile-empty-title">No downloads yet</div>
            <div class="nm-profile-empty-copy">Files downloaded from the app are saved in your device Downloads.</div>
            <button type="button" class="nm-profile-download-action" id="nm-open-downloads">Open downloads</button>
          </div>
        </div>

        <div class="nm-section-title" data-sec="library">Library &amp; Personalization</div>
        <div class="nm-card-group" data-sec="library">
          <div class="nm-item" id="nm-btn-library-hub" data-keywords="history likes saved library watch my list">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #f97316, #ef4444);">${ICONS.libraryHub}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">History &amp; Library</div>
              <div class="nm-item-subtitle">History, Likes &amp; Saved</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>

          <div class="nm-item" id="nm-btn-appearance-hub" data-keywords="appearance playback theme dark mode light amoled follow system video quality">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #6366f1, #4f46e5);">${ICONS.appearanceHub}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">Appearance &amp; Playback</div>
              <div class="nm-item-subtitle">Appearance, Themes &amp; Video Quality</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>
        </div>

        <div class="nm-section-title" data-sec="streaming">Streaming Quality</div>
        <div class="nm-card-group" data-sec="streaming">
          <div class="nm-item" id="nm-1080p-row">
            <div class="nm-item-icon sq" style="background: linear-gradient(135deg, #e50914, #ff3b4e); font-weight:800; font-size:14px; letter-spacing:0.3px;">HD</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">1080p Full HD Streaming</div>
              <div class="nm-item-subtitle" id="nm-hd-status">${isHdOn ? 'High-bitrate 1080p active' : 'Standard definition streaming'}</div>
            </div>
            <label class="nm-switch">
              <input type="checkbox" id="nm-hd-checkbox" ${isHdOn ? 'checked' : ''}>
              <span class="nm-slider"></span>
            </label>
          </div>
        </div>

        <div class="nm-section-title" data-sec="general">General &amp; Preferences</div>
        <div class="nm-card-group" data-sec="general">
          <div class="nm-item" id="nm-btn-app-info">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #2563eb, #1d4ed8);">${ICONS.info}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">App Info</div>
              <div class="nm-item-subtitle">Version v${NM_VERSION} (${NM_CHANNEL}), architecture &amp; details</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>

          <div class="nm-item" id="nm-btn-app-updates">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #22c55e, #15803d);">${ICONS.updates}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">App Updates</div>
              <div class="nm-item-subtitle">Check for new releases &amp; auto-update</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>

          <div class="nm-item" id="nm-btn-advanced">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #7c3aed, #5b21b6);">${ICONS.bolt}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">Advanced</div>
              <div class="nm-item-subtitle">Screen Refresh Rate &amp; System Intensity</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>
        </div>

        <div class="nm-section-title" data-sec="beta">Beta Testing</div>
        <div class="nm-card-group" data-sec="beta">
          <div class="nm-item" id="nm-btn-beta-testing" data-keywords="beta testing experimental features">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #06b6d4, #0284c7);">${ICONS.beta}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">Beta Testing</div>
              <div class="nm-item-subtitle">Experimental beta features &amp; early previews</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(settingsDiv);
    const profileLogout = document.getElementById('nm-profile-logout');
    if (profileLogout) profileLogout.addEventListener('click', logoutFromApp);
    const openDownloads = document.getElementById('nm-open-downloads');
    if (openDownloads) {
      openDownloads.addEventListener('click', function () {
        if (window.NetMirrorNative && window.NetMirrorNative.openDownloads) {
          window.NetMirrorNative.openDownloads();
        } else {
          showToast('Downloads are available on your device.');
        }
      });
    }
    if (window.__HF_SESSION_USER__) updateProfileSummary(window.__HF_SESSION_USER__);

    // Hub Subpage A: History & Library
    const libHubSub = document.createElement('div');
    libHubSub.id = 'nm-sub-library';
    libHubSub.className = 'nm-subpage';
    libHubSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">History &amp; Library</div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-section-title">Your Activity</div>
        <div class="nm-card-group">
          <div class="nm-item" id="nm-btn-history">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #f97316, #ef4444);">${ICONS.history}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">History</div>
              <div class="nm-item-subtitle">Watched movies &amp; series (15-day history)</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>

          <div class="nm-item" id="nm-btn-likes">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #ec4899, #e11d48);">${ICONS.likes}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">Likes</div>
              <div class="nm-item-subtitle">Liked movies &amp; series (Coming soon)</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>

          <div class="nm-item" id="nm-btn-saved">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #f59e0b, #d97706);">${ICONS.saved}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">Saved</div>
              <div class="nm-item-subtitle">Movies &amp; series saved to My List</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(libHubSub);

    // Hub Subpage B: Appearance & Playback
    const appHubSub = document.createElement('div');
    appHubSub.id = 'nm-sub-appearance-hub';
    appHubSub.className = 'nm-subpage';
    appHubSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">Appearance &amp; Playback</div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-section-title">Display &amp; Media</div>
        <div class="nm-card-group">
          <div class="nm-item" id="nm-btn-appearance">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #6366f1, #4f46e5);">${ICONS.appearance}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">Appearance</div>
              <div class="nm-item-subtitle">Dark Mode, Follow system &amp; AMOLED Dark</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>

          <div class="nm-item" id="nm-btn-video-quality">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #14b8a6, #0d9488);">${ICONS.quality}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">Video Quality</div>
              <div class="nm-item-subtitle" id="nm-vq-main-sub">Default playback: High</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(appHubSub);

    // Subpage 1: History
    const histSub = document.createElement('div');
    histSub.id = 'nm-sub-history';
    histSub.className = 'nm-subpage';
    histSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">History</div>
        </div>
        <div class="nm-sub-menu-wrap">
          <button type="button" class="nm-top-icon-btn" id="nm-hist-menu-btn">${ICONS.dots}</button>
          <div class="nm-sub-dropdown" id="nm-hist-dropdown">
            <div class="nm-sub-dropdown-item" id="nm-hist-clear-btn">Clear watch history</div>
          </div>
        </div>
      </div>
      <div class="nm-content">
        <div id="nm-history-list"></div>
      </div>
    `;
    document.body.appendChild(histSub);

    // Subpage 2: Likes
    const likesSub = document.createElement('div');
    likesSub.id = 'nm-sub-likes';
    likesSub.className = 'nm-subpage';
    likesSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">Likes</div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-capsule-bar" id="nm-likes-tabs">
          <div class="nm-capsule-opt active" data-cat="series">Series</div>
          <div class="nm-capsule-opt" data-cat="movie">Movies</div>
        </div>
        <div id="nm-likes-grid"></div>
      </div>
    `;
    document.body.appendChild(likesSub);

    // Subpage 3: Saved
    const savedSub = document.createElement('div');
    savedSub.id = 'nm-sub-saved';
    savedSub.className = 'nm-subpage';
    savedSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">Saved</div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-capsule-bar" id="nm-saved-tabs">
          <div class="nm-capsule-opt active" data-cat="series">Series</div>
          <div class="nm-capsule-opt" data-cat="movie">Movies</div>
        </div>
        <div id="nm-saved-grid"></div>
      </div>
    `;
    document.body.appendChild(savedSub);

    // Subpage 4: Appearance
    const appSub = document.createElement('div');
    appSub.id = 'nm-sub-appearance';
    appSub.className = 'nm-subpage';
    appSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">Appearance</div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-section-title">Theme Mode</div>
        <div class="nm-card-group">
          <div class="nm-item" id="nm-dark-row">
            <div class="nm-item-text">
              <div class="nm-item-title">Dark Mode</div>
              <div class="nm-item-subtitle" id="nm-dark-status">Grey dark mode enabled</div>
            </div>
            <label class="nm-switch">
              <input type="checkbox" id="nm-dark-checkbox">
              <span class="nm-slider"></span>
            </label>
          </div>
          <div class="nm-item" id="nm-follow-sys-row">
            <div class="nm-item-text">
              <div class="nm-item-title">Follow system</div>
              <div class="nm-item-subtitle" id="nm-follow-sys-status">Follow your device Dark/Light theme</div>
            </div>
            <label class="nm-switch">
              <input type="checkbox" id="nm-follow-sys-checkbox">
              <span class="nm-slider"></span>
            </label>
          </div>
        </div>

        <div class="nm-section-title">OLED Display</div>
        <div class="nm-card-group">
          <div class="nm-item" id="nm-amoled-row">
            <div class="nm-item-text">
              <div class="nm-item-title">Amoled Dark</div>
              <div class="nm-item-subtitle" id="nm-amoled-status">Switch on for pure black OLED theme</div>
            </div>
            <label class="nm-switch">
              <input type="checkbox" id="nm-amoled-checkbox">
              <span class="nm-slider"></span>
            </label>
          </div>
        </div>
        <div style="font-size:12.5px; color:var(--nm-subtext); margin:12px 10px 0 10px; line-height:1.45;">
          Turning Dark Mode off switches the entire app interface to optimized Light Mode while keeping the video player dark. Enable Follow system to match your device theme automatically.
        </div>
      </div>
    `;
    document.body.appendChild(appSub);

    // Subpage 5: Video Quality
    const vqSub = document.createElement('div');
    vqSub.id = 'nm-sub-quality';
    vqSub.className = 'nm-subpage';
    vqSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">Video Quality</div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-section-title">Playback Preference</div>
        <div class="nm-card-group" style="padding:18px 16px;">
          <div class="nm-item-title" style="margin-bottom:4px;">Select Video Quality</div>
          <div class="nm-item-subtitle" style="margin-bottom:14px;">Automatically selects preferred stream quality when available</div>
          <div class="nm-capsule-bar" id="nm-vq-tabs" style="margin-bottom:0;">
            <div class="nm-capsule-opt" data-q="low">Low</div>
            <div class="nm-capsule-opt" data-q="medium">Medium</div>
            <div class="nm-capsule-opt" data-q="high">High</div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(vqSub);

    // Subpage 6: App Info (Matches photo_1_2026-11-28_22-13-15.jpg)
    const infoSub = document.createElement('div');
    infoSub.id = 'nm-sub-info';
    infoSub.className = 'nm-subpage';
    infoSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">App Info</div>
        </div>
        <div class="nm-sub-menu-wrap">
          <button type="button" class="nm-top-icon-btn" id="nm-info-menu-btn">${ICONS.dots}</button>
          <div class="nm-sub-dropdown" id="nm-info-dropdown">
            <div class="nm-sub-dropdown-item" id="nm-info-copy-all">Copy details</div>
          </div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-info-hero">
          <div class="nm-app-icon-box">
            <img src="${NM_HARRY_FLIX_ICON_URI}" alt="Harry Flix Icon" />
          </div>
          <div class="nm-info-name">Harry Flix</div>
          <div class="nm-info-ver-row">
            <span class="nm-info-ver-text">Version ${NM_VERSION} (Build ${NM_BUILD})</span>
            <span class="nm-pill-badge">✓ ${NM_CHANNEL}</span>
          </div>
        </div>

        <div class="nm-section-title">Application Specifications</div>
        <div class="nm-card-group">
          <div class="nm-item" id="nm-copy-pkg-row">
            <div class="nm-spec-icon">${ICONS.pkg}</div>
            <div class="nm-item-text">
              <div class="nm-item-title">Package Name</div>
              <div class="nm-item-subtitle">app.harryflix.nmv2</div>
            </div>
            <div class="nm-item-vsep" style="margin-right:10px;margin-left:10px;"></div>
            <div class="nm-copy-btn" aria-label="Copy package name">${ICONS.copy}</div>
          </div>
          <div class="nm-item"><div class="nm-spec-icon">${ICONS.android}</div><div class="nm-item-text"><div class="nm-item-title">Target SDK</div><div class="nm-item-subtitle">Android 15 (API 35)</div></div></div>
          <div class="nm-item"><div class="nm-spec-icon">${ICONS.cpu}</div><div class="nm-item-text"><div class="nm-item-title">Architecture</div><div class="nm-item-subtitle">Universal (arm64-v8a, armeabi-v7a, x86, x86_64)</div></div></div>
          <div class="nm-item"><div class="nm-spec-icon">${ICONS.speed}</div><div class="nm-item-text"><div class="nm-item-title">Motion Engine</div><div class="nm-item-subtitle">60/120 FPS Hardware-Accelerated Compositor</div></div></div>
          <div class="nm-item"><div class="nm-spec-icon">${ICONS.shield}</div><div class="nm-item-text"><div class="nm-item-title">Ad Policy</div><div class="nm-item-subtitle">Automated Background Handshake (Zero Intrusive Popups)</div></div></div>
          <div class="nm-item"><div class="nm-spec-icon">${ICONS.lock}</div><div class="nm-item-text"><div class="nm-item-title">Security &amp; Sandbox</div><div class="nm-item-subtitle">Audited (No screen capture, no mic, zero trackers)</div></div></div>
          <div class="nm-item"><div class="nm-spec-icon">${ICONS.user}</div><div class="nm-item-text"><div class="nm-item-title">Developer &amp; Maintainer</div><div class="nm-item-subtitle">smartworldarafath</div></div></div>
        </div>
      </div>
    `;
    document.body.appendChild(infoSub);

    // Subpage 7: App Updates (Matches 1795877180756.jpg)
    const updatesSub = document.createElement('div');
    updatesSub.id = 'nm-sub-updates';
    updatesSub.className = 'nm-subpage';
    updatesSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">App Updates</div>
        </div>
        <div class="nm-sub-menu-wrap">
          <button type="button" class="nm-top-icon-btn" id="nm-upd-menu-btn">${ICONS.dots}</button>
          <div class="nm-sub-dropdown" id="nm-upd-dropdown">
            <div class="nm-sub-dropdown-item" id="nm-upd-github-btn">View on GitHub</div>
          </div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-section-title">Installed Version</div>
        <div class="nm-card-group">
          <div class="nm-item" style="cursor:default;">
            <div class="nm-upd-circle ok">${ICONS.check}</div>
            <div class="nm-item-text">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="nm-item-title" style="margin-bottom:0;">Harry Flix v${NM_VERSION}</span>
                <span class="nm-pill-badge green">✓ Installed</span>
              </div>
              <div class="nm-item-subtitle" id="nm-installed-sub" style="margin-top:4px;">Currently active build on this device${sizeText}</div>
            </div>
          </div>
        </div>

        <div class="nm-section-title">Latest Release Status</div>
        <div class="nm-card-group" id="nm-update-result">
          <div class="nm-item" style="justify-content:center; padding: 24px;">
            <div style="color: var(--nm-subtext); font-size:14px;" id="nm-update-status-text">Checking for updates from GitHub...</div>
          </div>
        </div>

        <button type="button" id="nm-check-update-btn" class="nm-upd-action-btn">
          <span>Check for Updates</span>
          <span style="display:inline-flex;">${ICONS.updates}</span>
        </button>
      </div>
    `;
    document.body.appendChild(updatesSub);

    // Subpage 8: Advanced Hub (Screen Refresh Rate & System Intensity)
    const advSub = document.createElement('div');
    advSub.id = 'nm-sub-advanced';
    advSub.className = 'nm-subpage';
    advSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">Advanced</div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-section-title">Display</div>
        <div class="nm-card-group">
          <div class="nm-item" id="nm-btn-screen-hz">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #7c3aed, #5b21b6);">${ICONS.bolt}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">Screen Refresh Rate</div>
              <div class="nm-item-subtitle" id="nm-adv-hz-sub">60Hz / 90Hz / 120Hz / Dynamic VRR</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>
        </div>

        <div class="nm-section-title">Visual Effects</div>
        <div class="nm-card-group">
          <div class="nm-item" id="nm-btn-sys-intensity">
            <div class="nm-item-icon" style="background: linear-gradient(135deg, #ec4899, #8b5cf6);">${ICONS.blur}</div>
            <div class="nm-item-vsep"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">System Intensity</div>
              <div class="nm-item-subtitle">Blur intensity, transparency &amp; Liquid Glass</div>
            </div>
            <div class="nm-chevron">${ICONS.chevRight}</div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(advSub);

    // Subpage 8A: Screen Refresh Rate
    const hzSub = document.createElement('div');
    hzSub.id = 'nm-sub-refresh-rate';
    hzSub.className = 'nm-subpage';
    hzSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">Screen Refresh Rate</div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-section-title">Display Refresh Rate</div>
        <div class="nm-card-group" id="nm-refresh-options">
          <div class="nm-radio-item" data-rate="60">
            <div class="nm-radio-circle"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">60Hz (Standard)</div>
              <div class="nm-item-subtitle">Standard smooth 60 FPS, maximum battery efficiency</div>
            </div>
          </div>
          <div class="nm-radio-item" data-rate="90">
            <div class="nm-radio-circle"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">90Hz (Balanced)</div>
              <div class="nm-item-subtitle">Enhanced fluid scrolling with balanced battery consumption</div>
            </div>
          </div>
          <div class="nm-radio-item" data-rate="120">
            <div class="nm-radio-circle"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">120Hz (Ultra Smooth 120 FPS)</div>
              <div class="nm-item-subtitle">Peak fluid animations on high refresh rate displays</div>
            </div>
          </div>
          <div class="nm-radio-item" data-rate="0">
            <div class="nm-radio-circle"></div>
            <div class="nm-item-text">
              <div class="nm-item-title">Dynamic / Variable (VRR)</div>
              <div class="nm-item-subtitle">Touch boost to maximum Hz while scrolling, drops to 60Hz when idle</div>
            </div>
          </div>
        </div>
        <div style="font-size:12px; color:var(--nm-subtext); margin: 12px 12px 0 12px; line-height:1.4;">
          Note: If your device does not physically support 90Hz or 120Hz display modes, standard 60Hz mode will be enforced automatically.
        </div>
      </div>
    `;
    document.body.appendChild(hzSub);

    // Subpage 8B: System Intensity (Blur + Transparency Sliders + Shared Live Media Window Preview + Liquid Glass)
    const intensitySub = document.createElement('div');
    intensitySub.id = 'nm-sub-system-intensity';
    intensitySub.className = 'nm-subpage';
    intensitySub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">System Intensity</div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-section-title">Transparent Blur</div>
        <div class="nm-card-group" style="padding:18px 16px;">
          <div class="nm-intensity-head">
            <div>
              <div class="nm-item-title" style="margin-bottom:2px;">Blur Intensity</div>
              <div class="nm-item-subtitle">Adjust backdrop blur across player &amp; season menus</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
              <span class="nm-blur-badge" id="nm-blur-val-badge">22px</span>
              <button type="button" class="nm-reset-btn" id="nm-blur-reset-btn">Reset</button>
            </div>
          </div>

          <input type="range" class="nm-range-input" id="nm-blur-slider" min="0" max="40" step="1" value="${getBlurIntensityPx()}">

          <div style="height:1px;background:var(--nm-divider);margin:2px 0 14px 0;"></div>

          <div class="nm-intensity-head">
            <div>
              <div class="nm-item-title" style="margin-bottom:2px;">Transparency Intensity</div>
              <div class="nm-item-subtitle">Adjust glass transparency across player &amp; season menus</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
              <span class="nm-blur-badge" id="nm-trans-val-badge">54%</span>
              <button type="button" class="nm-reset-btn" id="nm-trans-reset-btn">Reset</button>
            </div>
          </div>

          <input type="range" class="nm-range-input" id="nm-trans-slider" min="0" max="100" step="1" value="${getTransparencyPct()}">

          <div class="nm-blur-preview-box" id="nm-blur-preview-box">
            <div class="nm-preview-scene">
              <div style="font-size:11px;font-weight:700;letter-spacing:1.2px;color:rgba(255,255,255,0.72);">LIVE PREVIEW</div>
              <div class="nm-preview-n">N</div>
              <div>
                <div style="font-size:12px;font-weight:700;color:#fff;margin-bottom:6px;">Media Window</div>
                <div class="nm-preview-bar"><div class="nm-preview-bar-fill"></div></div>
              </div>
            </div>
            <div class="nm-blur-preview-panel">
              <div class="nm-preview-top">
                <span>Menu</span>
                <span class="nm-preview-cc-badge">CC</span>
              </div>
              <div class="nm-preview-row active">▶ Off</div>
              <div class="nm-preview-row">English</div>
              <div class="nm-preview-row">Hindi</div>
            </div>
          </div>
        </div>

        <div class="nm-section-title">Experimental Material</div>
        <div class="nm-card-group">
          <div class="nm-item" id="nm-liquid-glass-row">
            <div class="nm-item-text">
              <div class="nm-item-title">Liquid Glass</div>
              <div class="nm-item-subtitle">Dynamic refractive glass effect (Under development)</div>
            </div>
            <label class="nm-switch">
              <input type="checkbox" id="nm-liquid-glass-checkbox">
              <span class="nm-slider"></span>
            </label>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(intensitySub);

    // Subpage 9: Beta Testing
    const betaSub = document.createElement('div');
    betaSub.id = 'nm-sub-beta';
    betaSub.className = 'nm-subpage';
    betaSub.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back" onclick="window.__NM_CLOSE_SUBPAGE__()">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">Beta Testing</div>
        </div>
      </div>
      <div class="nm-content">
        <div class="nm-section-title">Beta Program</div>
        <div class="nm-card-group">
          <div class="nm-item" id="nm-beta-toggle-row">
            <div class="nm-item-text">
              <div class="nm-item-title">Enable Beta Testing</div>
              <div class="nm-item-subtitle" id="nm-beta-status">Off — Enable to access upcoming beta features</div>
            </div>
            <label class="nm-switch">
              <input type="checkbox" id="nm-beta-checkbox">
              <span class="nm-slider"></span>
            </label>
          </div>
        </div>

        <div id="nm-beta-features-wrap" style="display:none;">
          <div class="nm-section-title">Beta Features</div>
          <div class="nm-card-group" style="padding:24px 18px; text-align:center;">
            <div style="font-size:15.5px;font-weight:700;color:var(--nm-text);margin-bottom:6px;">No Beta Features Yet</div>
            <div class="nm-item-subtitle">Beta program is active. New experimental features will appear here in upcoming updates.</div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(betaSub);

    // ==========================================
    // 8. SETTINGS EVENT HANDLERS
    // ==========================================
    // Search toggle & live filter
    const searchBtn = document.getElementById('nm-settings-search-btn');
    const searchWrap = document.getElementById('nm-settings-search-wrap');
    const searchInput = document.getElementById('nm-settings-search-input');
    searchBtn.addEventListener('click', function () {
      const open = searchWrap.classList.toggle('open');
      if (open) {
        searchInput.focus();
      } else {
        searchInput.value = '';
        filterSettingsRows('');
      }
    });
    searchInput.addEventListener('input', function () {
      filterSettingsRows(searchInput.value);
    });

    function filterSettingsRows(q) {
      const term = String(q || '').trim().toLowerCase();
      const content = document.getElementById('nm-settings-content');
      if (!content) return;
      content.querySelectorAll('.nm-card-group').forEach(function (group) {
        let visibleCount = 0;
        group.querySelectorAll('.nm-item').forEach(function (row) {
          const text = (row.textContent + ' ' + (row.getAttribute('data-keywords') || '')).toLowerCase();
          const show = !term || text.indexOf(term) !== -1;
          row.style.display = show ? '' : 'none';
          if (show) visibleCount++;
        });
        const sec = group.getAttribute('data-sec');
        group.style.display = visibleCount ? '' : 'none';
        const titleEl = content.querySelector('.nm-section-title[data-sec="' + sec + '"]');
        if (titleEl) titleEl.style.display = visibleCount ? '' : 'none';
      });
    }

    // Multi-level subpage stack helpers
    const subpageStack = [];
    window.__NM_SUBPAGE_STACK__ = subpageStack;

    function closeDropdowns() {
      document.querySelectorAll('.nm-sub-dropdown').forEach(function (d) { d.classList.remove('open'); });
    }

    function openSubpage(subId) {
      closeDropdowns();
      const sub = document.getElementById(subId);
      if (!sub) return;
      const existingIdx = subpageStack.indexOf(subId);
      if (existingIdx !== -1) {
        subpageStack.splice(existingIdx, 1);
      }
      subpageStack.push(subId);
      sub.style.zIndex = String(1000002 + subpageStack.length);
      sub.classList.add('active');
      window.__NM_SETTINGS_SUBPAGE_OPEN__ = subpageStack.length > 0;
    }

    window.__NM_CLOSE_SUBPAGE__ = function () {
      closeDropdowns();
      if (subpageStack.length > 0) {
        const topId = subpageStack.pop();
        const topEl = document.getElementById(topId);
        if (topEl) topEl.classList.remove('active');
      } else {
        document.querySelectorAll('.nm-subpage.active').forEach(function (el) { el.classList.remove('active'); });
      }
      window.__NM_SETTINGS_SUBPAGE_OPEN__ = subpageStack.length > 0;
    };

    window.__NM_CLOSE_SETTINGS__ = function () {
      closeDropdowns();
      subpageStack.length = 0;
      document.querySelectorAll('.nm-subpage').forEach(function (el) { el.classList.remove('active'); });
      window.__NM_SETTINGS_SUBPAGE_OPEN__ = false;
      settingsDiv.classList.remove('active');
      window.__NM_SETTINGS_OPEN__ = false;
      document.querySelectorAll('.bottom-navigation-container .link-container').forEach(function (li) {
        li.classList.remove('active');
      });
      const homeLi = document.querySelector('.bottom-navigation-container .link-container:first-child');
      if (homeLi) homeLi.classList.add('active');
      if (typeof window.__NM_SYNC_DOCK__ === 'function') {
        window.__NM_SYNC_DOCK__(getRouteSectionIndex());
      }
    };

    // Main settings & nested hub navigation bindings
    document.getElementById('nm-btn-library-hub').addEventListener('click', function () {
      openSubpage('nm-sub-library');
    });
    document.getElementById('nm-btn-appearance-hub').addEventListener('click', function () {
      syncVideoQualityUI();
      openSubpage('nm-sub-appearance-hub');
    });
    document.getElementById('nm-btn-history').addEventListener('click', function () {
      renderHistoryList();
      openSubpage('nm-sub-history');
    });
    document.getElementById('nm-btn-likes').addEventListener('click', function () {
      renderLikesGrid(window.__NM_LIKES_TAB__ || 'series');
      openSubpage('nm-sub-likes');
    });
    document.getElementById('nm-btn-saved').addEventListener('click', function () {
      renderSavedGrid(window.__NM_SAVED_TAB__ || 'series');
      openSubpage('nm-sub-saved');
    });
    document.getElementById('nm-btn-appearance').addEventListener('click', function () {
      syncAppearanceUI(false);
      openSubpage('nm-sub-appearance');
    });
    document.getElementById('nm-btn-video-quality').addEventListener('click', function () {
      syncVideoQualityUI();
      openSubpage('nm-sub-quality');
    });
    document.getElementById('nm-btn-app-info').addEventListener('click', function () {
      openSubpage('nm-sub-info');
    });
    document.getElementById('nm-btn-app-updates').addEventListener('click', function () {
      const sub = document.getElementById('nm-installed-sub');
      if (sub && window.NetMirrorNative && window.NetMirrorNative.getApkSizeMb) {
        const mb = window.NetMirrorNative.getApkSizeMb();
        sub.textContent = 'Currently active build on this device' + (mb ? ' • ' + mb : '');
      }
      openSubpage('nm-sub-updates');
      fetchLatestGitHubRelease();
    });
    document.getElementById('nm-btn-advanced').addEventListener('click', function () {
      const savedRate = localStorage.getItem('nm_pref_hz') || '120';
      const sub = document.getElementById('nm-adv-hz-sub');
      if (sub) sub.textContent = savedRate === '0' ? 'Active: Dynamic / Variable (VRR)' : 'Active: ' + savedRate + 'Hz display mode';
      openSubpage('nm-sub-advanced');
    });
    document.getElementById('nm-btn-screen-hz').addEventListener('click', function () {
      openSubpage('nm-sub-refresh-rate');
      initRefreshRateUI();
    });
    document.getElementById('nm-btn-sys-intensity').addEventListener('click', function () {
      syncIntensityUI();
      openSubpage('nm-sub-system-intensity');
    });
    document.getElementById('nm-btn-beta-testing').addEventListener('click', function () {
      syncBetaUI();
      openSubpage('nm-sub-beta');
    });

    // Beta Testing Toggle
    const betaCb = document.getElementById('nm-beta-checkbox');
    const betaStatus = document.getElementById('nm-beta-status');
    const betaWrap = document.getElementById('nm-beta-features-wrap');
    function syncBetaUI() {
      const on = localStorage.getItem('nm_beta_enabled') === '1';
      if (betaCb) betaCb.checked = on;
      if (betaWrap) betaWrap.style.display = on ? '' : 'none';
      if (betaStatus) {
        betaStatus.textContent = on
          ? 'On — Beta features section unlocked below'
          : 'Off — Enable to access upcoming beta features';
      }
    }
    function setBetaEnabled(on) {
      localStorage.setItem('nm_beta_enabled', on ? '1' : '0');
      syncBetaUI();
    }
    document.getElementById('nm-beta-toggle-row').addEventListener('click', function (e) {
      if (e.target.closest('.nm-switch')) return;
      setBetaEnabled(!betaCb.checked);
    });
    betaCb.addEventListener('change', function (e) {
      e.stopPropagation();
      setBetaEnabled(betaCb.checked);
    });
    syncBetaUI();

    // System Intensity (Blur + Transparency Sliders + Reset + Shared Live Preview + Liquid Glass lock)
    const blurSlider = document.getElementById('nm-blur-slider');
    const blurBadge = document.getElementById('nm-blur-val-badge');
    const blurResetBtn = document.getElementById('nm-blur-reset-btn');
    const transSlider = document.getElementById('nm-trans-slider');
    const transBadge = document.getElementById('nm-trans-val-badge');
    const transResetBtn = document.getElementById('nm-trans-reset-btn');
    const liquidCb = document.getElementById('nm-liquid-glass-checkbox');
    function syncIntensityUI() {
      const px = applyBlurIntensity();
      const pct = applyTransparencyIntensity();
      if (blurSlider) blurSlider.value = String(px);
      if (blurBadge) blurBadge.textContent = px + 'px';
      if (transSlider) transSlider.value = String(pct);
      if (transBadge) transBadge.textContent = pct + '%';
      if (liquidCb) liquidCb.checked = false;
    }
    if (blurSlider) {
      blurSlider.addEventListener('input', function () {
        const px = parseInt(blurSlider.value, 10);
        const applied = applyBlurIntensity(px);
        localStorage.setItem('nm_blur_px', String(applied));
        if (blurBadge) blurBadge.textContent = applied + 'px';
      });
    }
    if (blurResetBtn) {
      blurResetBtn.addEventListener('click', function () {
        localStorage.setItem('nm_blur_px', String(DEFAULT_BLUR_PX));
        syncIntensityUI();
        showToast('Blur intensity reset to default (' + DEFAULT_BLUR_PX + 'px)');
      });
    }
    if (transSlider) {
      transSlider.addEventListener('input', function () {
        const pct = parseInt(transSlider.value, 10);
        const applied = applyTransparencyIntensity(pct);
        localStorage.setItem('nm_transparency_pct', String(applied));
        if (transBadge) transBadge.textContent = applied + '%';
      });
    }
    if (transResetBtn) {
      transResetBtn.addEventListener('click', function () {
        localStorage.setItem('nm_transparency_pct', String(DEFAULT_TRANSPARENCY_PCT));
        syncIntensityUI();
        showToast('Transparency reset to default (' + DEFAULT_TRANSPARENCY_PCT + '%)');
      });
    }
    function handleLiquidGlassAttempt(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (liquidCb) liquidCb.checked = false;
      const row = document.getElementById('nm-liquid-glass-row');
      if (row) {
        const sw = row.querySelector('.nm-switch');
        if (sw) {
          sw.classList.remove('nm-shake');
          void sw.offsetWidth;
          sw.classList.add('nm-shake');
        }
      }
      showToast('Liquid Glass is under development');
    }
    document.getElementById('nm-liquid-glass-row').addEventListener('click', handleLiquidGlassAttempt);
    if (liquidCb) {
      liquidCb.addEventListener('change', handleLiquidGlassAttempt);
    }
    syncIntensityUI();

    // History clear dropdown
    document.getElementById('nm-hist-menu-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      document.getElementById('nm-hist-dropdown').classList.toggle('open');
    });
    document.getElementById('nm-hist-clear-btn').addEventListener('click', function () {
      closeDropdowns();
      NMLibrary.clearHistory();
      renderHistoryList();
      showToast('Watch history cleared');
    });

    // Likes & Saved capsule tabs
    document.querySelectorAll('#nm-likes-tabs .nm-capsule-opt').forEach(function (el) {
      el.addEventListener('click', function () { renderLikesGrid(el.getAttribute('data-cat')); });
    });
    document.querySelectorAll('#nm-saved-tabs .nm-capsule-opt').forEach(function (el) {
      el.addEventListener('click', function () { renderSavedGrid(el.getAttribute('data-cat')); });
    });

    // Appearance switches (fixed: no double-toggle when tapping .nm-switch capsule slider)
    const darkCb = document.getElementById('nm-dark-checkbox');
    const followCb = document.getElementById('nm-follow-sys-checkbox');
    const amoledCb = document.getElementById('nm-amoled-checkbox');

    function setThemePreferences(opts) {
      if (typeof opts.followSystem === 'boolean') {
        localStorage.setItem('nm_theme_follow_system', opts.followSystem ? '1' : '0');
      }
      if (typeof opts.dark === 'boolean') {
        localStorage.setItem('nm_theme_dark', opts.dark ? '1' : '0');
        if (!opts.dark && typeof opts.amoled !== 'boolean') {
          localStorage.setItem('nm_theme_amoled', '0');
        }
      }
      if (typeof opts.amoled === 'boolean') {
        localStorage.setItem('nm_theme_amoled', opts.amoled ? '1' : '0');
        if (opts.amoled && localStorage.getItem('nm_theme_follow_system') !== '1') {
          localStorage.setItem('nm_theme_dark', '1');
        }
      }
      syncAppearanceUI(true);
    }

    document.getElementById('nm-dark-row').addEventListener('click', function (e) {
      if (e.target.closest('.nm-switch') || darkCb.disabled) return;
      const nextDark = !darkCb.checked;
      setThemePreferences({ dark: nextDark, amoled: nextDark ? amoledCb.checked : false });
    });
    darkCb.addEventListener('change', function (e) {
      e.stopPropagation();
      if (darkCb.disabled) return;
      setThemePreferences({ dark: darkCb.checked, amoled: darkCb.checked ? amoledCb.checked : false });
    });

    document.getElementById('nm-follow-sys-row').addEventListener('click', function (e) {
      if (e.target.closest('.nm-switch')) return;
      setThemePreferences({ followSystem: !followCb.checked });
    });
    followCb.addEventListener('change', function (e) {
      e.stopPropagation();
      setThemePreferences({ followSystem: followCb.checked });
    });

    document.getElementById('nm-amoled-row').addEventListener('click', function (e) {
      if (e.target.closest('.nm-switch')) return;
      setThemePreferences({ amoled: !amoledCb.checked });
    });
    amoledCb.addEventListener('change', function (e) {
      e.stopPropagation();
      setThemePreferences({ amoled: amoledCb.checked });
    });
    syncAppearanceUI(false);

    // Video Quality capsule
    document.querySelectorAll('#nm-vq-tabs .nm-capsule-opt').forEach(function (el) {
      el.addEventListener('click', function () {
        const q = el.getAttribute('data-q');
        localStorage.setItem('nm_video_quality', q);
        syncVideoQualityUI();
        showToast('Video Quality set to ' + q.charAt(0).toUpperCase() + q.slice(1));
      });
    });
    syncVideoQualityUI();

    // 1080p Toggle (keeps live cookie & backend integration, no double-toggle)
    const hdCheckbox = document.getElementById('nm-hd-checkbox');
    const hdStatus = document.getElementById('nm-hd-status');
    function toggleHdQuality() {
      fetch('/mobile/setting.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'X-Requested-With': 'XMLHttpRequest'
        },
        body: 'hd=hd',
        credentials: 'include'
      })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        const isHd = (data && data.hd === 'on');
        hdCheckbox.checked = isHd;
        hdStatus.textContent = isHd ? 'High-bitrate 1080p active' : 'Standard definition streaming';
        showToast(isHd ? '1080p Full HD Enabled' : '1080p Standard Quality Enabled');
      })
      .catch(function () {
        showToast('Error toggling 1080p setting');
      });
    }
    document.getElementById('nm-1080p-row').addEventListener('click', function (e) {
      if (e.target.closest('.nm-switch')) return;
      toggleHdQuality();
    });
    hdCheckbox.addEventListener('change', function (e) {
      e.stopPropagation();
      toggleHdQuality();
    });

    // App Info Copy & Menu
    document.getElementById('nm-copy-pkg-row').addEventListener('click', function () {
      copyToClipboard('app.harryflix.nmv2', 'Package name copied');
    });
    document.getElementById('nm-info-menu-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      document.getElementById('nm-info-dropdown').classList.toggle('open');
    });
    document.getElementById('nm-info-copy-all').addEventListener('click', function () {
      closeDropdowns();
      copyToClipboard(
        'Harry Flix v' + NM_VERSION + ' (Build ' + NM_BUILD + ' - ' + NM_CHANNEL + ')\nPackage: app.harryflix.nmv2\nTarget SDK: Android 15 (API 35)\nDeveloper: smartworldarafath',
        'App details copied'
      );
    });

    // App Updates Menu & GitHub Checker
    document.getElementById('nm-upd-menu-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      document.getElementById('nm-upd-dropdown').classList.toggle('open');
    });
    document.getElementById('nm-upd-github-btn').addEventListener('click', function () {
      closeDropdowns();
      const url = 'https://github.com/smartworldarafath/Netmirror/releases';
      if (window.NetMirrorNative && window.NetMirrorNative.downloadUpdate) {
        window.NetMirrorNative.downloadUpdate(url);
      } else {
        window.open(url, '_blank');
      }
    });

    function renderUpdateError(msg) {
      const resultGroup = document.getElementById('nm-update-result');
      const lastTs = parseInt(localStorage.getItem('nm_last_update_check') || '0', 10) || Date.now();
      resultGroup.innerHTML = `
        <div class="nm-item" style="cursor:default;">
          <div class="nm-upd-circle err">${ICONS.alert}</div>
          <div class="nm-item-text">
            <div class="nm-item-title" style="font-size:15.5px;font-weight:500;">${escapeHtml(msg)}</div>
            <div class="nm-item-subtitle" style="margin-top:4px;">Last checked: ${escapeHtml(formatLastChecked(lastTs))}</div>
          </div>
          <div class="nm-retry-btn" id="nm-upd-retry-inline">RETRY</div>
        </div>
      `;
      document.getElementById('nm-upd-retry-inline').addEventListener('click', fetchLatestGitHubRelease);
    }

    function fetchLatestGitHubRelease() {
      const resultGroup = document.getElementById('nm-update-result');
      resultGroup.innerHTML = `
        <div class="nm-item" style="justify-content:center; padding: 24px;">
          <div style="color: var(--nm-subtext); font-size:14px;">Checking for updates from GitHub...</div>
        </div>
      `;

      const nowTs = Date.now();
      localStorage.setItem('nm_last_update_check', String(nowTs));

      fetch('https://api.github.com/repos/smartworldarafath/Netmirror/releases/latest')
        .then(function (r) { return r.json(); })
        .then(function (release) {
          if (!release || !release.tag_name) {
            renderUpdateError('Unable to check updates (Offline or rate limit).');
            return;
          }
          const latestTag = release.tag_name;
          const cmp = compareSemver(latestTag, NM_VERSION);
          if (cmp <= 0) {
            resultGroup.innerHTML = `
              <div class="nm-item" style="cursor:default;">
                <div class="nm-upd-circle ok">${ICONS.check}</div>
                <div class="nm-item-text">
                  <div class="nm-item-title" style="font-size:15.5px;">You're on the latest version</div>
                  <div class="nm-item-subtitle" style="margin-top:4px;">Latest GitHub release: ${escapeHtml(latestTag)} • Checked ${escapeHtml(formatLastChecked(nowTs))}</div>
                </div>
              </div>
            `;
            return;
          }

          const releaseName = release.name || latestTag;
          let apkAsset = null;
          if (release.assets && release.assets.length > 0) {
            apkAsset = release.assets.find(function (a) { return a.name && a.name.endsWith('.apk'); }) || release.assets[0];
          }
          const downloadUrl = apkAsset ? apkAsset.browser_download_url : release.html_url;

          resultGroup.innerHTML = `
            <div class="nm-item" style="flex-direction:column; align-items:flex-start; cursor:default;">
              <div style="display:flex; justify-content:space-between; width:100%; align-items:center; gap:8px;">
                <div class="nm-item-title" style="color:#e50914;">${escapeHtml(releaseName)}</div>
                <span class="nm-pill-badge">${escapeHtml(latestTag)}</span>
              </div>
              <div id="nm-upd-notes" class="nm-item-subtitle" style="margin-top:8px; max-height:130px; overflow-y:auto; white-space:pre-line; width:100%;"></div>
              <div style="margin-top:14px; width:100%;">
                <button type="button" id="nm-download-update-btn" style="width:100%; padding:12px; background:#10b981; color:#fff; border:none; border-radius:999px; font-weight:700; cursor:pointer;">
                  Download &amp; Install Update
                </button>
              </div>
            </div>
          `;
          document.getElementById('nm-upd-notes').textContent = release.body || 'No release notes provided.';
          document.getElementById('nm-download-update-btn').addEventListener('click', function () {
            if (window.NetMirrorNative && window.NetMirrorNative.downloadUpdate) {
              window.NetMirrorNative.downloadUpdate(downloadUrl);
            } else {
              window.open(downloadUrl, '_blank');
            }
          });
        })
        .catch(function () {
          renderUpdateError('Unable to check updates (Offline or rate limit).');
        });
    }

    document.getElementById('nm-check-update-btn').addEventListener('click', fetchLatestGitHubRelease);

    // Advanced Refresh Rate UI
    function initRefreshRateUI() {
      const savedRate = localStorage.getItem('nm_pref_hz') || '120';
      highlightRefreshRate(savedRate);
      document.querySelectorAll('#nm-refresh-options .nm-radio-item').forEach(function (item) {
        if (item._nmBound) return;
        item._nmBound = true;
        item.addEventListener('click', function () {
          const target = item.getAttribute('data-rate');
          const intRate = parseInt(target, 10);
          if (window.NetMirrorNative && window.NetMirrorNative.setRefreshRate) {
            const success = window.NetMirrorNative.setRefreshRate(intRate);
            if (success) {
              localStorage.setItem('nm_pref_hz', target);
              highlightRefreshRate(target);
            } else {
              showToast("Your Device Doesn't Support " + target + 'Hz');
            }
          } else {
            localStorage.setItem('nm_pref_hz', target);
            highlightRefreshRate(target);
            showToast('Refresh rate set to ' + (intRate === 0 ? 'VRR (Dynamic)' : target + 'Hz'));
          }
        });
      });
    }

    function highlightRefreshRate(rate) {
      document.querySelectorAll('#nm-refresh-options .nm-radio-item').forEach(function (el) {
        el.classList.toggle('selected', el.getAttribute('data-rate') === String(rate));
      });
    }

    // Close open dropdowns when tapping outside
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nm-sub-menu-wrap')) {
        closeDropdowns();
      }
    });
  }

  // ==========================================
  // 9. DETAILS MODAL REDESIGN, LIKES/SAVE, SLIDING TABS & SEASONS POPUP
  // ==========================================
  function getModalCurrentItem() {
    const modal = document.getElementById('exampleModalScrollable');
    if (!modal) return null;
    const id = modal.getAttribute('data-post') || '';
    if (!id) return null;
    const title = (modal.querySelector('.model-title')?.textContent || '').trim() || 'Untitled';
    const dataType = modal.getAttribute('data-type') || '';
    const type = dataType === 't' ? 'series' : 'movie';
    return {
      id: id,
      title: title,
      poster: 'https://imgcdn.kim/poster/h/' + id + '.jpg',
      vPoster: 'https://imgcdn.kim/nf/v/200/' + id + '.jpg',
      type: type
    };
  }

  function setActionButtonLabel(btn, text) {
    if (!btn) return;
    const secondSpan = btn.querySelector('span.btn:nth-child(2)');
    if (secondSpan) {
      secondSpan.textContent = text;
      return;
    }
    const nodes = btn.childNodes;
    for (let i = nodes.length - 1; i >= 0; i--) {
      if (nodes[i].nodeType === 3 && nodes[i].nodeValue.trim().length > 0) {
        nodes[i].nodeValue = text;
        return;
      }
    }
    const firstIcon = btn.querySelector('span.btn:first-child');
    const candidates = btn.querySelectorAll('span, p, div');
    for (let i = candidates.length - 1; i >= 0; i--) {
      if (candidates[i] !== firstIcon && candidates[i].children.length === 0) {
        candidates[i].textContent = text;
        return;
      }
    }
  }

  function triggerPopAnim(el) {
    if (!el) return;
    el.classList.remove('nm-pop-anim');
    void el.offsetWidth;
    el.classList.add('nm-pop-anim');
  }

  function syncModalMyListState(animateTarget) {
    const modal = document.getElementById('exampleModalScrollable');
    if (!modal) return;
    const id = modal.getAttribute('data-post') || '';
    const btns = modal.querySelectorAll('.model-rating-box .btn-main');

    // 0: Save / Saved
    const saveBtn = btns[0] || modal.querySelector('.btn-mylist2');
    if (saveBtn) {
      const saved = id ? NMLibrary.isSaved(id) : false;
      saveBtn.classList.toggle('nm-saved-on', saved);
      const iconSpan = saveBtn.querySelector('span.btn:first-child');
      if (iconSpan) iconSpan.innerHTML = ICONS.bookmark;
      setActionButtonLabel(saveBtn, saved ? 'Saved' : 'Save');
      if (animateTarget === 'save') triggerPopAnim(saveBtn);
    }

    // 1: Like / Liked (heart)
    const likeBtn = btns[1];
    if (likeBtn) {
      likeBtn.classList.add('nm-btn-like');
      const liked = id ? NMLibrary.isLiked(id) : false;
      likeBtn.classList.toggle('nm-liked-on', liked);
      const likeIconSpan = likeBtn.querySelector('span.btn:first-child');
      if (likeIconSpan) likeIconSpan.innerHTML = ICONS.heart;
      setActionButtonLabel(likeBtn, liked ? 'Liked' : 'Like');
      if (animateTarget === 'like') triggerPopAnim(likeBtn);
    }

    // Inject N SERIES / N MOVIE badge if empty
    const badgeWrap = modal.querySelector('.model-film-series-img');
    const dataType = modal.getAttribute('data-type');
    if (badgeWrap && !badgeWrap.querySelector('img') && id) {
      const lbl = dataType === 't' ? 'SERIES' : 'FILM';
      badgeWrap.innerHTML = '<div class="nm-type-badge"><span class="nm-type-n">N</span><span class="nm-type-lbl">' + lbl + '</span></div>';
    }
  }

  function syncModalTabPill(instant) {
    const modal = document.getElementById('exampleModalScrollable');
    if (!modal) return;
    const row = modal.querySelector('.model-morethis .model-row');
    if (!row) return;
    let pill = row.querySelector('.nm-modal-tab-pill');
    if (!pill) {
      pill = document.createElement('div');
      pill.className = 'nm-modal-tab-pill';
      row.insertBefore(pill, row.firstChild);
    }
    const tabs = Array.from(row.querySelectorAll('.model-ep, .model-mlt, .model-md')).filter(function (el) {
      return el.offsetWidth > 0;
    });
    if (!tabs.length) {
      pill.style.opacity = '0';
      return;
    }
    const active = tabs.find(function (el) {
      return el.classList.contains('active') || el.classList.contains('selected');
    }) || tabs[0];
    const left = active.offsetLeft;
    const width = active.offsetWidth;
    if (width <= 0) return;
    if (instant) {
      pill.style.transition = 'none';
      pill.style.width = width + 'px';
      pill.style.transform = 'translateX(' + left + 'px)';
      pill.style.opacity = '1';
      void pill.offsetWidth;
      pill.style.transition = '';
    } else {
      pill.style.width = width + 'px';
      pill.style.transform = 'translateX(' + left + 'px)';
      pill.style.opacity = '1';
    }
  }

  let _activeSeasonSelect = null;
  function ensureSeasonPopupDOM() {
    let pop = document.getElementById('nm-season-popup');
    if (pop) return pop;
    pop = document.createElement('div');
    pop.id = 'nm-season-popup';
    pop.innerHTML =
      '<div id="nm-season-backdrop"></div>' +
      '<div id="nm-season-sheet" role="dialog" aria-modal="true" aria-label="Select Season">' +
        '<div class="nm-season-topbar">' +
          '<span class="nm-season-top-title">Select Season</span>' +
          '<button type="button" class="nm-season-close" aria-label="Close">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="nm-season-list" id="nm-season-list"></div>' +
      '</div>';
    pop.addEventListener('click', function (e) {
      if (e.target === pop || e.target.id === 'nm-season-backdrop' || e.target.closest('.nm-season-close')) {
        closeSeasonPopup();
      }
    });
    document.body.appendChild(pop);
    return pop;
  }

  function closeSeasonPopup() {
    const pop = document.getElementById('nm-season-popup');
    if (pop) {
      pop.classList.remove('open');
      setTimeout(function () {
        if (!pop.classList.contains('open')) {
          pop.classList.remove('visible');
        }
      }, 240);
    }
    _activeSeasonSelect = null;
  }

  function openSeasonPopup(selectEl) {
    if (!selectEl) return;
    const options = Array.from(selectEl.options || []);
    if (!options.length) return;
    applyBlurIntensity(getBlurIntensityPx());
    applyTransparencyIntensity(getTransparencyPct());
    const pop = ensureSeasonPopupDOM();
    const list = pop.querySelector('#nm-season-list');
    _activeSeasonSelect = selectEl;
    list.innerHTML = '';

    options.forEach(function (opt) {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = opt.value === selectEl.value || opt.selected;
      btn.className = 'nm-season-opt' + (isSelected ? ' active' : '');
      btn.textContent = opt.textContent.trim();
      btn.addEventListener('click', function () {
        if (_activeSeasonSelect) {
          _activeSeasonSelect.value = opt.value;
          _activeSeasonSelect.dispatchEvent(new Event('change', { bubbles: true }));
          setTimeout(function () { syncModalTabPill(true); }, 120);
        }
        closeSeasonPopup();
      });
      list.appendChild(btn);
    });

    pop.classList.add('visible');
    void pop.offsetWidth;
    requestAnimationFrame(function () {
      pop.classList.add('open');
    });
  }

  function syncModalPlayButtonState(forceState) {
    const modal = document.getElementById('exampleModalScrollable');
    if (!modal) return;
    const playBtn = modal.querySelector('.model-btn-play');
    if (!playBtn) return;
    const labelSpan = playBtn.querySelector('.btn-main-play');
    const origImg = playBtn.querySelector('img');
    const playerEl = document.getElementById('player');
    const isPlayerActive = !!(playerEl && !playerEl.classList.contains('hide')) && forceState !== 'closed';

    if (!isPlayerActive) {
      if (labelSpan) {
        if (playBtn.dataset.origLabel && playBtn.dataset.origLabel !== 'Pause') {
          labelSpan.textContent = playBtn.dataset.origLabel;
        } else {
          const cur = labelSpan.textContent.trim();
          if (cur && cur !== 'Pause') playBtn.dataset.origLabel = cur;
        }
      }
      const dynIcon = playBtn.querySelector('.nm-playbtn-dyn-icon');
      if (dynIcon) dynIcon.style.display = 'none';
      if (origImg) origImg.style.display = '';
      return;
    }

    if (labelSpan) {
      const curTxt = labelSpan.textContent.trim();
      if (curTxt && curTxt !== 'Pause') {
        playBtn.dataset.origLabel = curTxt;
      } else if (!playBtn.dataset.origLabel) {
        playBtn.dataset.origLabel = 'Play';
      }
    }

    let dynIcon = playBtn.querySelector('.nm-playbtn-dyn-icon');
    if (!dynIcon && labelSpan) {
      dynIcon = document.createElement('span');
      dynIcon.className = 'nm-playbtn-dyn-icon';
      dynIcon.style.cssText = 'display:inline-flex;align-items:center;margin-right:10px;';
      playBtn.insertBefore(dynIcon, labelSpan);
    }
    if (origImg) origImg.style.display = 'none';
    if (dynIcon) dynIcon.style.display = 'inline-flex';

    let st = forceState;
    if (!st && typeof window.jwplayer === 'function') {
      try {
        const pl = window.jwplayer('jw');
        if (pl && typeof pl.getState === 'function') st = pl.getState();
      } catch (err) {}
    }
    if (!st) st = 'playing';

    if (st === 'playing' || st === 'buffering') {
      if (dynIcon) {
        dynIcon.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1.3"/><rect x="14" y="4" width="4" height="16" rx="1.3"/></svg>';
      }
      if (labelSpan) labelSpan.textContent = 'Pause';
    } else {
      if (dynIcon) {
        dynIcon.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>';
      }
      if (labelSpan) labelSpan.textContent = 'Resume';
    }
  }

  function enhanceModalUI() {
    const modal = document.getElementById('exampleModalScrollable');
    if (!modal || modal._nmEnhanced) return;
    modal._nmEnhanced = true;

    const modalPlayBtn = modal.querySelector('.model-btn-play');
    if (modalPlayBtn && !modalPlayBtn._nmPlayHooked) {
      modalPlayBtn._nmPlayHooked = true;
      modalPlayBtn.addEventListener('click', function (e) {
        const playerEl = document.getElementById('player');
        const active = playerEl && !playerEl.classList.contains('hide');
        if (!active || typeof window.jwplayer !== 'function') return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        try {
          const pl = window.jwplayer('jw');
          const st = (pl && typeof pl.getState === 'function') ? pl.getState() : '';
          if (st === 'playing' || st === 'buffering') {
            pl.pause(true);
            syncModalPlayButtonState('paused');
          } else {
            pl.play(true);
            syncModalPlayButtonState('playing');
          }
        } catch (err) {}
      }, true);
    }

    const header = modal.querySelector('.modal-header');
    if (header && !header.querySelector('.nm-modal-back')) {
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'nm-modal-back';
      backBtn.setAttribute('aria-label', 'Back');
      backBtn.innerHTML = ICONS.chevLeft;
      backBtn.addEventListener('click', function () {
        const closeBtn = modal.querySelector('.btn-close2');
        if (closeBtn) closeBtn.click();
      });
      header.appendChild(backBtn);
    }

    // Action buttons inside .model-rating-box
    const btns = modal.querySelectorAll('.model-rating-box .btn-main');
    // 0: Save / Saved
    if (btns[0]) {
      btns[0].addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const item = getModalCurrentItem();
        if (item) {
          const res = NMLibrary.toggleSaved(item);
          syncModalMyListState('save');
          showToast(res.saved ? 'Saved' : 'Removed from Saved');
        }
      }, true);
    }
    // 1: Like / Liked
    if (btns[1]) {
      btns[1].addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const item = getModalCurrentItem();
        if (item) {
          const res = NMLibrary.toggleLike(item);
          syncModalMyListState('like');
          showToast(res.liked ? 'Added to Likes' : 'Removed from Likes');
        }
      }, true);
    }
    // 2: Share
    if (btns[2]) {
      btns[2].addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const item = getModalCurrentItem();
        const shareMsg = item
          ? 'Watch "' + item.title + '" on Harry Flix: https://net52.cc/mobile/home'
          : 'Watch on Harry Flix: https://net52.cc/mobile/home';
        if (window.NetMirrorNative && window.NetMirrorNative.shareText) {
          window.NetMirrorNative.shareText(shareMsg);
        } else {
          copyToClipboard(shareMsg, 'Share link copied');
        }
      }, true);
    }
    // 3: Reports — intentional no-op (future feature)
    if (btns[3]) {
      btns[3].addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      }, true);
    }

    // Sliding selection pill on Episodes / More Like This / More Details
    const tabsRow = modal.querySelector('.model-morethis .model-row');
    if (tabsRow && !tabsRow._nmTabHooked) {
      tabsRow._nmTabHooked = true;
      tabsRow.addEventListener('click', function (e) {
        const tab = e.target.closest('.model-ep, .model-mlt, .model-md');
        if (!tab) return;
        requestAnimationFrame(function () {
          setTimeout(function () { syncModalTabPill(false); }, 16);
        });
      }, true);
    }

    // Intercept native <select class="season-box"> popup with Transparent Blur popup
    if (!modal._nmSeasonHooked) {
      modal._nmSeasonHooked = true;
      function interceptSeasonSelect(e) {
        const sel = e.target.closest('.season-box');
        if (!sel) return;
        if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ' && e.key !== 'ArrowDown') return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        try { sel.blur(); } catch (err) {}
        if (e.type === 'click' || e.type === 'keydown') {
          openSeasonPopup(sel);
        }
      }
      modal.addEventListener('mousedown', interceptSeasonSelect, true);
      modal.addEventListener('click', interceptSeasonSelect, true);
      modal.addEventListener('keydown', interceptSeasonSelect, true);
    }

    syncModalMyListState();
    setTimeout(function () { syncModalTabPill(true); }, 60);
  }

  function neutralizeLegacyRotation() {
    const noop = function () {};
    noop._nmNoop = true;
    ['myrotate', 'autoRotate', 'rotateToLandscape', 'rotateToPortrait'].forEach(function (fn) {
      if (typeof window[fn] !== 'function' || !window[fn]._nmNoop) {
        window[fn] = noop;
      }
    });
    if (window.ReactNativeWebView && typeof window.ReactNativeWebView.postMessage === 'function' && !window.ReactNativeWebView.postMessage._nmWrapped) {
      const origPost = window.ReactNativeWebView.postMessage.bind(window.ReactNativeWebView);
      const wrappedPost = function (msg) {
        if (msg === 'rotate_landscape' || msg === 'rotate_portrait') return;
        return origPost(msg);
      };
      wrappedPost._nmWrapped = true;
      window.ReactNativeWebView.postMessage = wrappedPost;
    }
    const p = document.getElementById('player');
    if (p) {
      p.classList.remove('rotate');
      p.querySelectorAll('.rotate').forEach(function (el) { el.classList.remove('rotate'); });
    }
  }

  function syncPlayerInlineBounds() {
    const modal = document.getElementById('exampleModalScrollable');
    const modalImg = modal && modal.querySelector('.modal-img');
    const isModalOpen = !!(modal && modal.classList.contains('show'));
    if (isModalOpen && modalImg && document.documentElement) {
      const r = modalImg.getBoundingClientRect();
      if (r.width > 80 && r.height > 60 && r.top >= -5 && r.top < 120) {
        document.documentElement.style.setProperty('--nm-inline-top', Math.round(r.top) + 'px');
        document.documentElement.style.setProperty('--nm-inline-left', Math.round(r.left) + 'px');
        document.documentElement.style.setProperty('--nm-inline-width', Math.round(r.width) + 'px');
        document.documentElement.style.setProperty('--nm-inline-height', Math.round(r.height) + 'px');
      }
    }
    return isModalOpen;
  }

  function syncPlayerOrientationClasses() {
    const playerEl = document.getElementById('player');
    const isActive = playerEl && !playerEl.classList.contains('hide');
    if (!isActive) {
      document.body.classList.remove('nm-player-portrait', 'nm-player-landscape', 'nm-player-inline');
      return;
    }
    const isLandscape = window.innerWidth > window.innerHeight;
    const isModalOpen = syncPlayerInlineBounds();
    document.body.classList.toggle('nm-player-landscape', isLandscape);
    document.body.classList.toggle('nm-player-portrait', !isLandscape);
    document.body.classList.toggle('nm-player-inline', !isLandscape && isModalOpen);
    playerEl.classList.remove('rotate');
    playerEl.querySelectorAll('.rotate').forEach(function (el) { el.classList.remove('rotate'); });
    if (typeof window.jwplayer === 'function') {
      try { window.jwplayer().resize('100%', '100%'); } catch (e) {}
    }
  }

  function setupSiteIntegrations() {
    if (window.__NM_SITE_HOOKED__) return;
    window.__NM_SITE_HOOKED__ = true;

    enhanceModalUI();
    neutralizeLegacyRotation();

    // Wrap set_model_post & playerstart once available
    function wrapSiteFns() {
      neutralizeLegacyRotation();
      if (typeof window.set_model_post === 'function' && !window.set_model_post._nmWrapped) {
        const origSet = window.set_model_post;
        const wrappedSet = function () {
          enhanceModalUI();
          const res = origSet.apply(this, arguments);
          setTimeout(function () { syncModalMyListState(); syncModalTabPill(true); }, 180);
          setTimeout(function () { syncModalMyListState(); syncModalTabPill(true); }, 650);
          setTimeout(function () { syncModalMyListState(); syncModalTabPill(true); }, 1600);
          return res;
        };
        wrappedSet._nmWrapped = true;
        window.set_model_post = wrappedSet;
      }

      if (typeof window.clear_model_post === 'function' && !window.clear_model_post._nmWrapped) {
        const origClear = window.clear_model_post;
        const wrappedClear = function () {
          const p = document.getElementById('player');
          if (p && !p.classList.contains('hide')) {
            document.body.classList.remove('nm-player-portrait', 'nm-player-landscape', 'nm-player-inline');
            if (window.NetMirrorNative && typeof window.NetMirrorNative.exitVideoPlayer === 'function') {
              try { window.NetMirrorNative.exitVideoPlayer(); } catch (err) {}
            }
            p.classList.add('hide');
            if (document.body) document.body.classList.remove('overflow3');
            if (typeof window.jwplayer === 'function') {
              try { window.jwplayer().stop().remove(); } catch (err) {}
            }
          }
          syncModalPlayButtonState('closed');
          return origClear.apply(this, arguments);
        };
        wrappedClear._nmWrapped = true;
        window.clear_model_post = wrappedClear;
      }

      if (typeof window.suggest_data === 'function' && !window.suggest_data._nmWrapped) {
        const origSuggest = window.suggest_data;
        const wrappedSuggest = function () {
          const res = origSuggest.apply(this, arguments);
          requestAnimationFrame(function () {
            setTimeout(function () {
              const p = document.getElementById('player');
              if (!p || p.classList.contains('hide')) {
                const playBtn = document.querySelector('#exampleModalScrollable .model-btn-play');
                const lbl = playBtn && playBtn.querySelector('.btn-main-play');
                if (playBtn && lbl && lbl.textContent.trim() !== 'Pause') {
                  playBtn.dataset.origLabel = lbl.textContent.trim() || 'Play';
                }
                syncModalPlayButtonState('closed');
              }
              syncModalMyListState();
              syncModalTabPill(true);
            }, 30);
          });
          return res;
        };
        wrappedSuggest._nmWrapped = true;
        window.suggest_data = wrappedSuggest;
      }

      if (typeof window.playerstart === 'function' && !window.playerstart._nmWrapped) {
        const origPlay = window.playerstart;
        const wrappedPlay = function (videoId) {
          const playBtn = document.querySelector('#exampleModalScrollable .model-btn-play');
          const lbl = playBtn && playBtn.querySelector('.btn-main-play');
          if (playBtn && lbl && lbl.textContent.trim() !== 'Pause') {
            playBtn.dataset.origLabel = lbl.textContent.trim() || 'Play';
          }
          recordWatchHistory(videoId);
          neutralizeLegacyRotation();
          if (window.NetMirrorNative && typeof window.NetMirrorNative.enterVideoPlayer === 'function') {
            try { window.NetMirrorNative.enterVideoPlayer(); } catch (err) {}
          }
          const res = origPlay.apply(this, arguments);
          applyBlurIntensity(getBlurIntensityPx());
          applyTransparencyIntensity(getTransparencyPct());
          syncModalPlayButtonState('playing');
          setTimeout(syncPlayerOrientationClasses, 60);
          setTimeout(syncPlayerOrientationClasses, 350);
          setTimeout(syncPlayerOrientationClasses, 800);
          attachPlayerQualityHook();
          return res;
        };
        wrappedPlay._nmWrapped = true;
        window.playerstart = wrappedPlay;
      }
    }

    wrapSiteFns();
    setTimeout(wrapSiteFns, 800);
    setTimeout(wrapSiteFns, 2500);

    // Bubble-phase delegated click handler so .post-data cards replaced via SPA navigation keep opening the Details Modal
    document.addEventListener('click', function (e) {
      if (e.target.closest('.recent-delete')) return;
      let postEl = e.target.closest('.post-data');
      if (!postEl) {
        const infoBtn = e.target.closest('.recent-info');
        if (infoBtn) {
          const row = infoBtn.closest('.recentwatch');
          postEl = row ? row.querySelector('.post-data') : null;
        }
      }
      if (!postEl) return;
      const postId = postEl.getAttribute('data-post');
      if (!postId || typeof window.set_model_post !== 'function') return;
      const modal = document.getElementById('exampleModalScrollable');
      if (!modal || !modal.classList.contains('show') || modal.getAttribute('data-post') !== postId) {
        window.set_model_post(postId);
      }
    });

    // Capture spotlight My List button as well
    document.addEventListener('click', function (e) {
      const spotMyList = e.target.closest('.spotlight .btn-mylist[data-post]');
      if (spotMyList) {
        const pid = spotMyList.getAttribute('data-post');
        if (pid) {
          const titleImg = document.querySelector('.spotlight .img-title');
          const altTitle = (titleImg && titleImg.getAttribute('alt')) || document.querySelector('.spotlight .rating')?.textContent || 'Featured Title';
          const res = NMLibrary.toggleSaved({
            id: pid,
            title: altTitle,
            poster: 'https://imgcdn.kim/poster/h/' + pid + '.jpg',
            vPoster: 'https://imgcdn.kim/nf/v/200/' + pid + '.jpg',
            type: 'movie'
          });
          showToast(res.saved ? 'Saved to My List' : 'Removed from My List');
        }
      }
    }, true);
  }

  function recordWatchHistory(videoId) {
    try {
      const modal = document.getElementById('exampleModalScrollable');
      const postId = (modal && modal.getAttribute('data-post')) || String(videoId || '');
      if (!postId) return;
      const isSeries = modal && modal.getAttribute('data-type') === 't';
      const title = (modal && modal.querySelector('.model-title')?.textContent?.trim()) || 'Title #' + postId;
      let extra = '';
      if (isSeries && videoId) {
        const epRow = document.querySelector('[data-ep_id="' + videoId + '"]');
        if (epRow) {
          const epNum = epRow.getAttribute('data-ep_num') || '';
          const epTitle = epRow.querySelector('.ep-title')?.textContent?.trim() || '';
          extra = [epNum, epTitle].filter(Boolean).join(' • ');
        }
      }
      NMLibrary.addHistory({
        id: postId,
        title: title,
        poster: 'https://imgcdn.kim/poster/h/' + postId + '.jpg',
        vPoster: 'https://imgcdn.kim/nf/v/200/' + postId + '.jpg',
        type: isSeries ? 'series' : 'movie',
        ts: Date.now(),
        extra: extra
      });
    } catch (e) {}
  }

  function attachPlayerQualityHook() {
    setTimeout(function () {
      try {
        if (typeof window.jwplayer !== 'function') return;
        const pl = window.jwplayer('jw');
        if (!pl || typeof pl.on !== 'function') return;

        let applied = false;
        let userManual = false;

        // Detect manual quality selection
        const menu = document.getElementById('jw-jw-settings-menu');
        if (menu && !menu._nmQualBound) {
          menu._nmQualBound = true;
          menu.addEventListener('click', function (ev) {
            if (ev.target.closest('#jw-jw-settings-submenu-quality .jw-settings-content-item')) {
              userManual = true;
            }
          }, true);
        }

        function applyPreferredQuality() {
          if (applied || userManual) return;
          const levels = pl.getQualityLevels && pl.getQualityLevels();
          if (!levels || levels.length <= 1) return;

          // Build non-Auto list with original indices
          const candidates = [];
          for (let i = 0; i < levels.length; i++) {
            const lbl = String(levels[i].label || '').toLowerCase();
            if (lbl === 'auto' || lbl === '') continue;
            const h = Number(levels[i].height) || parseInt(lbl, 10) || 0;
            const br = Number(levels[i].bitrate) || 0;
            candidates.push({ idx: i, score: h * 100000 + br });
          }
          if (!candidates.length) return;

          candidates.sort(function (a, b) { return a.score - b.score; });
          const pref = getPreferredQuality();
          let pick = candidates[candidates.length - 1]; // high
          if (pref === 'low') {
            pick = candidates[0];
          } else if (pref === 'medium') {
            pick = candidates[Math.floor((candidates.length - 1) / 2)];
          }

          applied = true;
          pl.setCurrentQuality(pick.idx);
        }

        pl.on('levels', applyPreferredQuality);
        pl.on('firstFrame', applyPreferredQuality);
        pl.on('play', function () { syncModalPlayButtonState('playing'); });
        pl.on('buffer', function () { syncModalPlayButtonState('buffering'); });
        pl.on('pause', function () { syncModalPlayButtonState('paused'); });
        pl.on('complete', function () { syncModalPlayButtonState('paused'); });
        pl.on('remove', function () { syncModalPlayButtonState('closed'); });
        applyPreferredQuality();
      } catch (e) {}
    }, 350);
  }

  // ==========================================
  // 10. FLOATING DOCK NAVIGATION & PLAYER VIEWPORT SYNC
  // ==========================================
  function getRouteSectionIndex() {
    const p = (window.location.pathname || '').toLowerCase();
    if (p.indexOf('series') !== -1) return 1;
    if (p.indexOf('movie') !== -1) return 2;
    return 0;
  }

  function updateDockIndicator(sectionIdx) {
    const navBar = document.getElementById('nm-floating-dock');
    if (!navBar) return;
    const buttons = Array.from(navBar.querySelectorAll('.nm-dock-item'));
    buttons.forEach(function (btn) {
      btn.classList.toggle('active', Number(btn.getAttribute('data-section')) === sectionIdx);
    });
    const targetBtn = buttons.find(function (b) { return Number(b.getAttribute('data-section')) === sectionIdx; });
    if (!targetBtn) return;

    const navRect = navBar.getBoundingClientRect();
    const btnRect = targetBtn.getBoundingClientRect();
    if (!navRect.width || !btnRect.width) return;

    const centerX = (btnRect.left - navRect.left) + (btnRect.width / 2);
    const barFollower = document.getElementById('nm-dock-bar');
    const ambientFollower = document.getElementById('nm-dock-ambient');
    const topReflectionFollower = document.getElementById('nm-dock-top-ref');

    if (barFollower) {
      const barWidth = Math.min(34, btnRect.width * 0.46);
      barFollower.style.width = barWidth + 'px';
      barFollower.style.transform = 'translate3d(' + (centerX - (barWidth / 2)) + 'px, 0, 0)';
    }
    if (ambientFollower) {
      const glowWidth = btnRect.width * 1.15;
      ambientFollower.style.width = glowWidth + 'px';
      ambientFollower.style.transform = 'translate3d(' + (centerX - (glowWidth / 2)) + 'px, 0, 0)';
    }
    if (topReflectionFollower) {
      const topWidth = btnRect.width * 0.65;
      topReflectionFollower.style.width = topWidth + 'px';
      topReflectionFollower.style.transform = 'translate3d(' + (centerX - (topWidth / 2)) + 'px, 0, 0)';
    }
    window.__NM_DOCK_SECTION__ = sectionIdx;
  }

  window.__NM_SYNC_DOCK__ = updateDockIndicator;

  function getLegacyNavUrl(sectionIdx) {
    const links = Array.from(document.querySelectorAll('.bottom-navigation-container a.nav-link'));
    let matchLink = null;
    if (sectionIdx === 0) {
      matchLink = links.find(function (a) { return /home/i.test(a.textContent || '') || /home/i.test(a.getAttribute('onclick') || ''); });
    } else if (sectionIdx === 1) {
      matchLink = links.find(function (a) { return /series/i.test(a.textContent || '') || /series/i.test(a.getAttribute('onclick') || ''); });
    } else if (sectionIdx === 2) {
      matchLink = links.find(function (a) { return /movie/i.test(a.textContent || '') || /movie/i.test(a.getAttribute('onclick') || ''); });
    }
    if (matchLink) {
      const m = (matchLink.getAttribute('onclick') || '').match(/location\.href\s*=\s*['"]([^'"]+)['"]/);
      if (m) return m[1];
    }
    if (sectionIdx === 1) return '/mobile/series?app=1';
    if (sectionIdx === 2) return '/mobile/movies?app=1';
    return '/mobile/home?app=1';
  }

  function navigateSectionSpa(targetUrl, sectionIdx) {
    const currentIdx = getRouteSectionIndex();
    if (sectionIdx === currentIdx && window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const mainContainer = document.querySelector('.tray-container') ||
                          document.querySelector('#main') ||
                          document.querySelector('.content') ||
                          document.body;

    mainContainer.style.transition = 'opacity 180ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms cubic-bezier(0.22, 1, 0.36, 1)';
    mainContainer.style.opacity = '0';
    mainContainer.style.transform = 'translate3d(0, 8px, 0)';

    fetch(targetUrl, {
      headers: { 'X-Requested-With': 'https://net52.cc/streamtape.php' }
    })
    .then(function (r) { return r.text(); })
    .then(function (html) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const newTray = doc.querySelector('.tray-container') || doc.querySelector('#main') || doc.querySelector('.content');

      if (newTray && mainContainer) {
        mainContainer.innerHTML = newTray.innerHTML;
        window.history.pushState(null, '', targetUrl);
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (window.lazyLazy && typeof window.lazyLazy.update === 'function') {
          try { window.lazyLazy.update(); } catch (err) {}
        }
        requestAnimationFrame(function () {
          mainContainer.style.transition = 'opacity 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 280ms cubic-bezier(0.22, 1, 0.36, 1)';
          mainContainer.style.opacity = '1';
          mainContainer.style.transform = 'translate3d(0, 0, 0)';
          setTimeout(function () {
            mainContainer.style.transform = '';
          }, 320);
        });
      } else {
        window.location.href = targetUrl;
      }
    })
    .catch(function () {
      window.location.href = targetUrl;
    });
  }

  function createLiveTVScreenDOM() {
    if (!document.body || document.getElementById('nm-live-tv-screen')) return;
    const screen = document.createElement('div');
    screen.id = 'nm-live-tv-screen';
    screen.className = 'nm-subpage';
    const channels = [
      { name: 'HUM TV', mark: 'H' },
      { name: 'ARY News', mark: 'ARY' },
      { name: 'Geo Entertainment', mark: 'G' },
      { name: 'Dunya News', mark: 'D' },
      { name: 'Samaa News', mark: 'S' },
      { name: 'BOL Entertainment', mark: 'B' },
      { name: 'KTN News', mark: 'K' },
      { name: 'Colors HD', mark: 'C' }
    ];
    screen.innerHTML = `
      <div class="nm-sub-header">
        <div class="nm-sub-left">
          <button type="button" class="nm-sub-back nm-live-back" aria-label="Back">${ICONS.chevLeft}</button>
          <div class="nm-sub-title">Live TV</div>
        </div>
        <span class="nm-pill-badge">Preview</span>
      </div>
      <div class="nm-content">
        <div class="nm-live-hero">
          <div class="nm-live-stage">
            <div class="nm-live-stage-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="6" width="18" height="13" rx="2.5" />
                <path d="m9 3 3 3 3-3" />
                <path d="m10 10 5 2.5-5 2.5z" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <div class="nm-live-stage-title">Live TV preview</div>
            <div class="nm-live-stage-copy">Player and channel service will be connected later.</div>
          </div>
        </div>
        <div class="nm-section-title">Channels · Coming soon</div>
        <div class="nm-live-channel-grid">
          ${channels.map(function (channel) {
            return `
              <button type="button" class="nm-live-channel-card" aria-label="${channel.name}, coming soon">
                <span class="nm-live-channel-mark">${channel.mark}</span>
                <span class="nm-live-channel-copy">
                  <span class="nm-live-channel-name">${channel.name}</span>
                  <span class="nm-live-channel-state">Coming soon</span>
                </span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(screen);
    screen.querySelector('.nm-live-back').addEventListener('click', closeLiveTVScreen);
    screen.querySelectorAll('.nm-live-channel-card').forEach(function (button) {
      button.addEventListener('click', function () {
        showToast('Live TV channels will be connected later.');
      });
    });
  }

  function openLiveTVScreen() {
    if (window.__NM_SETTINGS_OPEN__ && typeof window.__NM_CLOSE_SETTINGS__ === 'function') {
      window.__NM_CLOSE_SETTINGS__();
    }
    const profilePopup = document.getElementById('nm-profile-pop');
    if (profilePopup && profilePopup.classList.contains('visible')) {
      closeProfilePopup();
    }
    createLiveTVScreenDOM();
    const screen = document.getElementById('nm-live-tv-screen');
    if (!screen) return;
    screen.classList.add('active');
    window.__NM_LIVE_TV_OPEN__ = true;
    updateDockIndicator(3);
  }

  function closeLiveTVScreen() {
    const screen = document.getElementById('nm-live-tv-screen');
    if (screen) screen.classList.remove('active');
    window.__NM_LIVE_TV_OPEN__ = false;
    updateDockIndicator(getRouteSectionIndex());
  }

  function createFloatingDock() {
    if (!document.body || document.getElementById('nm-floating-dock')) return;
    if (!document.querySelector('.bottom-navigation-container')) return;

    const dock = document.createElement('nav');
    dock.id = 'nm-floating-dock';
    dock.setAttribute('aria-label', 'Primary Navigation');
    dock.innerHTML = `
      <div id="nm-dock-ambient" class="nm-dock-follower"></div>
      <div id="nm-dock-top-ref" class="nm-dock-follower"></div>
      <div id="nm-dock-bar" class="nm-dock-follower"></div>

      <button type="button" data-section="0" class="nm-dock-item" aria-label="Home">
        <div class="nm-dock-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4.5 10.2L12 3.5l7.5 6.7v8.8a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4.5 19v-8.8z" />
            <path d="M9.8 20.5v-5.3a1.2 1.2 0 0 1 1.2-1.2h2a1.2 1.2 0 0 1 1.2 1.2v5.3" />
          </svg>
        </div>
        <span class="nm-dock-label">Home</span>
      </button>

      <button type="button" data-section="1" class="nm-dock-item" aria-label="Series">
        <div class="nm-dock-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M8.5 3.5L12 7l3.5-3.5" />
            <rect x="4" y="7" width="16" height="11" rx="2.2" />
            <path d="M8.5 21h7" />
            <path d="M12 18v3" />
          </svg>
        </div>
        <span class="nm-dock-label">Series</span>
      </button>

      <div class="nm-dock-center" role="img" aria-label="Harry Flix">
        <div class="nm-dock-center-halo"></div>
        <div class="nm-dock-h-wrap" aria-hidden="true">
          <svg viewBox="0 0 100 110" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="nmDockHGrad" x1="20" y1="10" x2="80" y2="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#FF3B1F" />
                <stop offset="52%" stop-color="#E61414" />
                <stop offset="100%" stop-color="#9A050A" />
              </linearGradient>
              <filter id="nmDockHShadow" x="10%" y="0%" width="80%" height="100%">
                <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000000" flood-opacity="0.65" />
              </filter>
            </defs>
            <circle cx="50" cy="55" r="39" fill="url(#nmDockHGrad)" opacity="0.14" />
            <g filter="url(#nmDockHShadow)">
              <path d="M25 18 V92 M75 18 V92 M25 55 H75" stroke="url(#nmDockHGrad)" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M29 23 V48 M29 63 V87 M71 23 V48 M71 63 V87 M34 55 H66" stroke="#FF806E" stroke-width="1.2" stroke-opacity="0.48" stroke-linecap="round" />
            </g>
          </svg>
        </div>
      </div>

      <button type="button" data-section="2" class="nm-dock-item" aria-label="Movies">
        <div class="nm-dock-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3.5" y="10.5" width="17" height="10" rx="2" />
            <path d="M3.8 8.2L19.5 4.5a1.2 1.2 0 0 1 1.4.9l.5 2.1-17.2 3.8-.4-2a1.1 1.1 0 0 1 0-1.1z" />
            <path d="M8.5 7.1l1.8 2.3" />
            <path d="M14.2 5.8l1.8 2.3" />
            <polygon points="10.3,13.5 10.3,17.5 14.3,15.5" fill="currentColor" stroke="none" />
          </svg>
        </div>
        <span class="nm-dock-label">Movies</span>
      </button>

      <button type="button" data-section="4" class="nm-dock-item" aria-label="Profile">
        <div class="nm-dock-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="8" r="3.5" />
            <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
          </svg>
        </div>
        <span class="nm-dock-label">Profile</span>
      </button>
    `;
    document.body.appendChild(dock);

    dock.querySelectorAll('.nm-dock-item').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const sec = Number(btn.getAttribute('data-section'));
        if (sec === 4) {
          openProfileScreen();
          return;
        }
        if (window.__NM_LIVE_TV_OPEN__) closeLiveTVScreen();
        if (window.__NM_SETTINGS_OPEN__ && typeof window.__NM_CLOSE_SETTINGS__ === 'function') {
          window.__NM_CLOSE_SETTINGS__();
        }
        updateDockIndicator(sec);
        navigateSectionSpa(getLegacyNavUrl(sec), sec);
      });
    });

    requestAnimationFrame(function () {
      updateDockIndicator(window.__NM_SETTINGS_OPEN__ ? 4 : (window.__NM_LIVE_TV_OPEN__ ? 3 : getRouteSectionIndex()));
    });
  }

  function setupBottomNav() {
    if (window.__NM_NAV_HOOKED__) return;
    window.__NM_NAV_HOOKED__ = true;

    window.addEventListener('resize', function () {
      const idx = window.__NM_SETTINGS_OPEN__ ? 4 : (window.__NM_LIVE_TV_OPEN__ ? 3 : (typeof window.__NM_DOCK_SECTION__ === 'number' ? window.__NM_DOCK_SECTION__ : getRouteSectionIndex()));
      updateDockIndicator(idx);
    });

    document.addEventListener('click', function (e) {
      const link = e.target.closest('.bottom-navigation-container a.nav-link');
      if (!link) return;

      if (link.classList.contains('setting-btn') || link.textContent.trim().toLowerCase().includes('setting')) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();

        openProfileScreen();
        return;
      }

      const onclickAttr = link.getAttribute('onclick') || '';
      let targetUrl = '';
      const m = onclickAttr.match(/location\.href\s*=\s*['"]([^'"]+)['"]/);
      if (m) targetUrl = m[1];
      if (!targetUrl || onclickAttr.includes('reload')) return;

      e.preventDefault();
      e.stopPropagation();

      if (window.__NM_LIVE_TV_OPEN__) closeLiveTVScreen();
      if (window.__NM_SETTINGS_OPEN__ && typeof window.__NM_CLOSE_SETTINGS__ === 'function') {
        window.__NM_CLOSE_SETTINGS__();
      }
      const sec = targetUrl.toLowerCase().includes('series') ? 1 : (targetUrl.toLowerCase().includes('movie') ? 2 : 0);
      updateDockIndicator(sec);
      navigateSectionSpa(targetUrl, sec);
    }, true);
  }

  function syncJwSettingsTabIndicator(instant) {
    const bar = document.querySelector('#player .jw-settings-topbar-buttons');
    if (!bar) return;
    let ind = bar.querySelector('.nm-jw-tab-indicator');
    if (!ind) {
      ind = document.createElement('div');
      ind.className = 'nm-jw-tab-indicator';
      bar.insertBefore(ind, bar.firstChild);
    }
    bar.classList.add('nm-has-indicator');
    const active = bar.querySelector('.jw-icon[aria-expanded="true"]:not(.jw-settings-close)');
    if (!active || active.offsetWidth <= 0) {
      ind.style.opacity = '0';
      return;
    }
    const left = active.offsetLeft;
    const width = active.offsetWidth;
    const height = active.offsetHeight;
    if (instant) {
      ind.style.transition = 'none';
      ind.style.width = width + 'px';
      ind.style.height = height + 'px';
      ind.style.transform = 'translate3d(' + left + 'px, -50%, 0)';
      ind.style.opacity = '1';
      void ind.offsetWidth;
      ind.style.transition = '';
    } else {
      ind.style.width = width + 'px';
      ind.style.height = height + 'px';
      ind.style.transform = 'translate3d(' + left + 'px, -50%, 0)';
      ind.style.opacity = '1';
    }
  }

  function setupPlayerNavSync() {
    if (window.__NM_PLAYERN_HOOKED__) return;
    window.__NM_PLAYERN_HOOKED__ = true;

    document.addEventListener('click', function (e) {
      if (e.target.closest('#player .jw-settings-topbar-buttons .jw-icon:not(.jw-settings-close)')) {
        requestAnimationFrame(function () {
          setTimeout(function () { syncJwSettingsTabIndicator(false); }, 16);
        });
      }
      if (e.target.closest('#player .jw-icon-settings, #player .jw-icon-cc, #player [aria-label="Audio Menu"]')) {
        requestAnimationFrame(function () {
          setTimeout(function () { syncJwSettingsTabIndicator(true); }, 24);
        });
      }

      // Intercept JW Player bottom-right Expand/Compress icon for smooth Portrait <-> Landscape toggle
      if (e.target.closest('#player .jw-icon-fullscreen')) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const box = document.querySelector('#player .player-box');
        if (box) {
          box.classList.remove('nm-rot-anim');
          void box.offsetWidth;
          box.classList.add('nm-rot-anim');
          setTimeout(function () { box.classList.remove('nm-rot-anim'); }, 450);
        }
        if (window.NetMirrorNative && typeof window.NetMirrorNative.toggleVideoOrientation === 'function') {
          try { window.NetMirrorNative.toggleVideoOrientation(); } catch (err) {}
        }
        setTimeout(function () {
          syncPlayerOrientationClasses();
          syncJwSettingsTabIndicator(true);
          if (typeof window.jwplayer === 'function') {
            try { window.jwplayer().resize('100%', '100%'); } catch (err) {}
          }
        }, 90);
        setTimeout(function () {
          syncPlayerOrientationClasses();
          syncJwSettingsTabIndicator(true);
          if (typeof window.jwplayer === 'function') {
            try { window.jwplayer().resize('100%', '100%'); } catch (err) {}
          }
        }, 280);
        return;
      }

      if (e.target.closest('.model-btn-play2, .btn-play2, .playerstart, .model-btn-play, .ep-img')) {
        const pEl = document.getElementById('player');
        const alreadyActive = pEl && !pEl.classList.contains('hide');
        if (alreadyActive && e.target.closest('.model-btn-play')) return;
        neutralizeLegacyRotation();
        if (window.NetMirrorNative && typeof window.NetMirrorNative.enterVideoPlayer === 'function') {
          try { window.NetMirrorNative.enterVideoPlayer(); } catch (err) {}
        }
        const bottomNav = document.querySelector('.bottom-navigation-container');
        if (bottomNav) {
          bottomNav.style.setProperty('display', 'none', 'important');
        }
        const dock = document.getElementById('nm-floating-dock');
        if (dock) {
          dock.style.setProperty('display', 'none', 'important');
        }
        setTimeout(syncPlayerOrientationClasses, 60);
      }

      if (e.target.closest('.btn-payer-back')) {
        document.body.classList.remove('nm-player-portrait', 'nm-player-landscape', 'nm-player-inline');
        syncModalPlayButtonState('closed');
        if (window.NetMirrorNative && typeof window.NetMirrorNative.exitVideoPlayer === 'function') {
          try { window.NetMirrorNative.exitVideoPlayer(); } catch (err) {}
        }
        const bottomNav = document.querySelector('.bottom-navigation-container');
        if (bottomNav) {
          bottomNav.style.removeProperty('display');
        }
        const dock = document.getElementById('nm-floating-dock');
        if (dock) {
          dock.style.removeProperty('display');
          requestAnimationFrame(function () {
            updateDockIndicator(window.__NM_SETTINGS_OPEN__ ? 4 : (window.__NM_LIVE_TV_OPEN__ ? 3 : getRouteSectionIndex()));
          });
        }
      }
    }, true);

    window.addEventListener('resize', function () {
      syncPlayerOrientationClasses();
      syncModalTabPill(true);
      syncJwSettingsTabIndicator(true);
    });
    window.addEventListener('orientationchange', function () {
      setTimeout(syncPlayerOrientationClasses, 80);
      setTimeout(syncPlayerOrientationClasses, 280);
      setTimeout(function () { syncJwSettingsTabIndicator(true); }, 300);
      setTimeout(syncModalTabPill, 120);
    });
  }

  // ==========================================
  // 11. AUTHORITATIVE ANDROID NATIVE BACK GESTURE (BUG 1)
  // ==========================================
  function nmPress() {
    // 0. Seasons popup open?
    const seasonPop = document.getElementById('nm-season-popup');
    if (seasonPop && (seasonPop.classList.contains('open') || seasonPop.classList.contains('visible'))) {
      closeSeasonPopup();
      return true;
    }

    // 1. Profile popup open?
    const profilePop = document.getElementById('nm-profile-pop');
    if (profilePop && profilePop.classList.contains('visible')) {
      closeProfilePopup();
      return true;
    }

    // Live TV is a top-level overlay, so close it before checking nested profile pages.
    const liveTVScreen = document.getElementById('nm-live-tv-screen');
    if (liveTVScreen && liveTVScreen.classList.contains('active')) {
      closeLiveTVScreen();
      return true;
    }

    // 2. Settings sub-screen open? (History, Likes, Saved, Appearance, Quality, Info, Updates, Advanced)
    if (window.__NM_SETTINGS_SUBPAGE_OPEN__ || document.querySelector('.nm-subpage.active')) {
      if (typeof window.__NM_CLOSE_SUBPAGE__ === 'function') {
        window.__NM_CLOSE_SUBPAGE__();
      }
      return true;
    }

    // 3. Settings main screen open?
    const settingsScreen = document.getElementById('nm-settings-screen');
    if (window.__NM_SETTINGS_OPEN__ || (settingsScreen && settingsScreen.classList.contains('active'))) {
      if (typeof window.__NM_CLOSE_SETTINGS__ === 'function') {
        window.__NM_CLOSE_SETTINGS__();
      }
      return true;
    }

    // 4. Video player active?
    const playerEl = document.getElementById('player');
    const isPlayerVisible = playerEl && !playerEl.classList.contains('hide');
    const hasJw = window.$ && $('#jw').hasClass('jwplayer');
    if (isPlayerVisible || hasJw || (document.body && document.body.classList.contains('overflow3'))) {
      document.body.classList.remove('nm-player-portrait', 'nm-player-landscape', 'nm-player-inline');
      syncModalPlayButtonState('closed');
      if (window.NetMirrorNative && typeof window.NetMirrorNative.exitVideoPlayer === 'function') {
        try { window.NetMirrorNative.exitVideoPlayer(); } catch (err) {}
      }
      const backBtn = document.querySelector('.btn-payer-back');
      if (backBtn) {
        backBtn.click();
      } else if (window.$) {
        $('#player').addClass('hide');
        $('.body').removeClass('overflow3');
        if (typeof window.jwplayer === 'function') {
          try { window.jwplayer().stop().remove(); } catch (err) {}
        }
      }
      const bottomNav = document.querySelector('.bottom-navigation-container');
      if (bottomNav) {
        bottomNav.style.removeProperty('display');
      }
      const dock = document.getElementById('nm-floating-dock');
      if (dock) {
        dock.style.removeProperty('display');
        requestAnimationFrame(function () {
          updateDockIndicator(window.__NM_SETTINGS_OPEN__ ? 4 : (window.__NM_LIVE_TV_OPEN__ ? 3 : getRouteSectionIndex()));
        });
      }
      return true;
    }

    // 5. Details modal open?
    if ((window.$ && $('#exampleModalScrollable').hasClass('show')) || document.querySelector('#exampleModalScrollable.show')) {
      const closeBtn = document.querySelector('.btn-close2');
      if (closeBtn) closeBtn.click();
      return true;
    }

    // 6. Search overlay open?
    const searchEl = document.getElementById('search');
    if (searchEl && getComputedStyle(searchEl).display !== 'none' && getComputedStyle(searchEl).left === '0px') {
      const sClose = document.querySelector('.btn-search-close');
      if (sClose) sClose.click();
      return true;
    }

    // 7. Normal browser history back?
    const isHome = window.location.pathname.includes('/mobile/home') || window.location.pathname === '/';
    if (window.history.length > 1 && !isHome) {
      window.history.back();
      return true;
    }

    // 8. Root Home -> Exit cleanly
    if (window.NetMirrorNative && window.NetMirrorNative.exitApp) {
      window.NetMirrorNative.exitApp();
      return true;
    }
    return false;
  }

  function installBackHandler() {
    try {
      if (typeof window.pressfromAPP === 'function' && window.pressfromAPP !== nmPress) {
        window.__NM_SITE_PRESS__ = window.pressfromAPP;
      }
      const desc = Object.getOwnPropertyDescriptor(window, 'pressfromAPP');
      if (!desc || desc.configurable) {
        Object.defineProperty(window, 'pressfromAPP', {
          configurable: true,
          enumerable: true,
          get: function () { return nmPress; },
          set: function (fn) {
            if (typeof fn === 'function' && fn !== nmPress) {
              window.__NM_SITE_PRESS__ = fn;
            }
          }
        });
      } else {
        window.pressfromAPP = nmPress;
      }
    } catch (e) {
      try { window.pressfromAPP = nmPress; } catch (e2) {}
    }
  }

  window.__NM_REASSERT__ = function () {
    applyThemeClasses(false);
    applyBlurIntensity(getBlurIntensityPx());
    applyTransparencyIntensity(getTransparencyPct());
    neutralizeLegacyRotation();
    syncPlayerOrientationClasses();
    installBackHandler();
    setupSiteIntegrations();
  };

  function authApiRequest(path, options) {
    if (!HF_AUTH_API_BASE) return Promise.reject(new Error('Account service is not connected yet.'));
    return fetch(HF_AUTH_API_BASE + path, {
      credentials: 'include',
      cache: 'no-store',
      ...(options || {})
    });
  }

  function safeActivateUrl(value) {
    try {
      const url = new URL(String(value || ''));
      return url.protocol === 'https:' && url.hostname === 'wa.me' ? url.href : '';
    } catch (e) {
      return '';
    }
  }

  function createAuthGate() {
    if (window.__HF_AUTH_GATE_NODE__ || !document.documentElement) return window.__HF_AUTH_GATE_NODE__;
    const gate = document.createElement('div');
    gate.id = 'nm-auth-gate';
    gate.hidden = true;
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    gate.setAttribute('aria-label', 'Harry Flix sign in');
    gate.addEventListener('submit', submitAuthGateForm);
    gate.addEventListener('click', handleAuthGateClick);
    document.documentElement.appendChild(gate);
    window.__HF_AUTH_GATE_NODE__ = gate;
    return gate;
  }

  function renderAuthGate(state, message) {
    window.__HF_AUTH_STATE__ = state;
    const gate = createAuthGate();
    if (!gate) return;
    if (state === 'active') {
      gate.hidden = true;
      gate.innerHTML = '';
      return;
    }

    gate.hidden = false;
    const activateUrl = safeActivateUrl(window.__HF_ACTIVATE_URL__);
    const activateLink = activateUrl
      ? '<a class="hf-auth-activate" href="' + escapeHtml(activateUrl) + '" data-hf-action="activate">Activate your plan</a>'
      : '<span class="hf-auth-activate" aria-disabled="true">Activate your plan</span>';

    let content = '';
    if (state === 'loading') {
      content = '<h1 class="hf-auth-title">Checking your account</h1><p class="hf-auth-copy">Please wait while we verify your plan.</p><div class="hf-auth-message">Connecting securely…</div>';
    } else if (state === 'login') {
      content = `
        <h1 class="hf-auth-title">Welcome back</h1>
        <p class="hf-auth-copy">Log in with the username and password given by your admin.</p>
        <form class="hf-auth-form" id="hf-login-form">
          <label class="hf-auth-label">Username
            <input class="hf-auth-input" name="username" autocomplete="username" autocapitalize="none" required maxlength="32">
          </label>
          <label class="hf-auth-label">Password
            <input class="hf-auth-input" name="password" type="password" autocomplete="current-password" required maxlength="128">
          </label>
          <button class="hf-auth-submit" type="submit">Log in</button>
          <p class="hf-auth-message" id="hf-auth-message" role="status">${escapeHtml(message || '')}</p>
        </form>
        ${activateLink}
        <p class="hf-auth-foot">Accounts are created by the Hairflix admin.</p>
      `;
    } else if (state === 'expired') {
      content = `
        <h1 class="hf-auth-title">Plan expired</h1>
        <p class="hf-auth-copy">Your Hairflix plan has expired. Contact the admin to renew it.</p>
        ${activateLink}
        <p class="hf-auth-message" id="hf-auth-message" role="status">${escapeHtml(message || '')}</p>
        <button class="hf-auth-submit" type="button" data-hf-action="retry">Check plan status</button>
        <button class="hf-auth-submit" type="button" data-hf-action="logout">Log out</button>
      `;
    } else {
      content = `
        <h1 class="hf-auth-title">Can’t connect</h1>
        <p class="hf-auth-copy">${escapeHtml(message || 'Check your internet connection and try again.')}</p>
        <button class="hf-auth-submit" type="button" data-hf-action="retry">Retry</button>
        ${activateLink}
        <p class="hf-auth-message" id="hf-auth-message" role="status"></p>
      `;
    }

    gate.innerHTML = '<div class="hf-auth-card"><div class="hf-auth-mark" aria-hidden="true">H</div><p class="nm-boot-name">HARRY FLIX</p>' + content + '</div>';
  }

  function updateProfileSummary(user) {
    const screen = document.getElementById('nm-settings-screen');
    if (!screen || !user) return;
    const summary = screen.querySelector('.nm-profile-summary');
    if (summary) {
      const subtitle = summary.querySelector('.nm-item-subtitle');
      const badge = summary.querySelector('.nm-pill-badge');
      if (subtitle) subtitle.textContent = 'Signed in as ' + user.username;
      if (badge) badge.textContent = 'Active';
    }
    const planCard = screen.querySelector('.nm-profile-plan-card');
    if (!planCard) return;
    const headingBadge = planCard.querySelector('.nm-profile-plan-head .nm-pill-badge');
    const planName = planCard.querySelector('.nm-profile-plan-name');
    const values = planCard.querySelectorAll('.nm-profile-stat-value');
    const expiry = user.planExpiresAt ? new Date(user.planExpiresAt) : null;
    const expiryText = expiry && !Number.isNaN(expiry.getTime())
      ? expiry.toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' })
      : '—';
    if (headingBadge) headingBadge.textContent = 'Active';
    if (planName) planName.textContent = (user.planName || 'Active') + ' plan';
    if (values[0]) values[0].textContent = user.planName || 'Active';
    if (values[1]) values[1].textContent = expiryText;
  }

  function unlockApp() {
    if (!window.__HF_AUTHENTICATED__) return;
    if (document.documentElement) document.documentElement.classList.remove('nm-auth-locked');
    const gate = createAuthGate();
    if (gate) gate.hidden = true;
    updateProfileSummary(window.__HF_SESSION_USER__);
  }

  function lockAppForAuth(state, message) {
    window.__HF_AUTHENTICATED__ = false;
    if (document.documentElement) document.documentElement.classList.add('nm-auth-locked');
    document.querySelectorAll('video, audio').forEach(function (media) {
      try { media.pause(); } catch (e) {}
    });
    renderAuthGate(state, message);
  }

  async function loadActivationConfig() {
    if (!HF_AUTH_API_BASE) return;
    try {
      const response = await authApiRequest('/api/public/config');
      if (!response.ok) return;
      const config = await response.json();
      window.__HF_ACTIVATE_URL__ = safeActivateUrl(config.activateUrl);
      if (window.__HF_AUTH_STATE__ && window.__HF_AUTH_STATE__ !== 'active') {
        renderAuthGate(window.__HF_AUTH_STATE__);
      }
    } catch (e) {}
  }

  async function checkAuthStatus(periodic) {
    if (!HF_AUTH_API_BASE) {
      if (!periodic) {
        window.__HF_AUTH_CHECK_DONE__ = true;
        renderAuthGate('offline', 'Account service is not connected yet.');
        releaseBootSplashWhenReady();
      }
      return;
    }
    try {
      const response = await authApiRequest('/api/auth/session');
      const payload = await response.json().catch(function () { return {}; });
      if (response.ok && payload.user) {
        window.__HF_SESSION_USER__ = payload.user;
        window.__HF_AUTHENTICATED__ = true;
        window.__HF_AUTH_CHECK_DONE__ = true;
        renderAuthGate('active');
        updateProfileSummary(payload.user);
        if (window.__NM_BOOT_COMPLETED__) unlockApp();
        if (!window.__HF_AUTH_RECHECK_TIMER__) {
          window.__HF_AUTH_RECHECK_TIMER__ = setInterval(function () {
            if (window.__HF_AUTHENTICATED__) checkAuthStatus(true);
          }, 60000);
        }
        releaseBootSplashWhenReady();
        return;
      }
      if (periodic && response.status !== 401 && response.status !== 403) return;
      window.__HF_SESSION_USER__ = null;
      window.__HF_AUTH_CHECK_DONE__ = true;
      if (payload.code === 'PLAN_EXPIRED') {
        lockAppForAuth('expired', payload.error);
      } else {
        lockAppForAuth('login', payload.code === 'ACCOUNT_DISABLED' ? 'This account is disabled. Contact the admin.' : '');
      }
      releaseBootSplashWhenReady();
    } catch (e) {
      if (periodic) return;
      window.__HF_AUTH_CHECK_DONE__ = true;
      lockAppForAuth('offline', 'The account service could not be reached. Check your connection and retry.');
      releaseBootSplashWhenReady();
    }
  }

  async function submitAuthGateForm(event) {
    const form = event.target.closest('#hf-login-form');
    if (!form) return;
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const message = document.getElementById('hf-auth-message');
    const formData = new FormData(form);
    button.disabled = true;
    if (message) message.textContent = 'Signing in…';
    try {
      const response = await authApiRequest('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.get('username'),
          password: formData.get('password')
        })
      });
      const payload = await response.json().catch(function () { return {}; });
      if (!response.ok) {
        if (response.status === 403 && payload.code === 'PLAN_EXPIRED') {
          lockAppForAuth('expired', payload.error);
        } else if (message) {
          message.textContent = payload.error || 'Username or password is incorrect.';
        }
        return;
      }
      const sessionResponse = await authApiRequest('/api/auth/session');
      const sessionPayload = await sessionResponse.json().catch(function () { return {}; });
      if (!sessionResponse.ok || !sessionPayload.user) {
        if (message) message.textContent = 'Could not keep a secure session. Check the connection and try again.';
        return;
      }
      window.__HF_SESSION_USER__ = sessionPayload.user;
      window.__HF_AUTHENTICATED__ = true;
      window.__HF_AUTH_CHECK_DONE__ = true;
      renderAuthGate('active');
      updateProfileSummary(sessionPayload.user);
      if (window.__NM_BOOT_COMPLETED__) unlockApp();
      if (!window.__HF_AUTH_RECHECK_TIMER__) {
        window.__HF_AUTH_RECHECK_TIMER__ = setInterval(function () {
          if (window.__HF_AUTHENTICATED__) checkAuthStatus(true);
        }, 60000);
      }
      releaseBootSplashWhenReady();
    } catch (e) {
      if (message) message.textContent = 'The account service could not be reached. Try again.';
    } finally {
      if (button.isConnected) button.disabled = false;
    }
  }

  async function logoutFromApp() {
    const button = document.getElementById('nm-profile-logout') ||
      (window.__HF_AUTH_GATE_NODE__ && window.__HF_AUTH_GATE_NODE__.querySelector('[data-hf-action="logout"]'));
    if (button) button.disabled = true;
    try {
      await authApiRequest('/api/auth/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}'
      });
      window.__HF_SESSION_USER__ = null;
      lockAppForAuth('login', 'You have signed out.');
      window.__HF_AUTH_CHECK_DONE__ = true;
    } catch (e) {
      if (button) button.disabled = false;
      showToast('Could not reach the account service; you are still signed in.');
    }
  }

  function handleAuthGateClick(event) {
    const action = event.target.closest('[data-hf-action]');
    if (!action) return;
    if (action.getAttribute('data-hf-action') === 'retry') {
      event.preventDefault();
      renderAuthGate('loading');
      checkAuthStatus(false);
    } else if (action.getAttribute('data-hf-action') === 'logout') {
      event.preventDefault();
      logoutFromApp();
    }
  }

  function startAuthGate() {
    if (!document.documentElement) return;
    if (window.__HF_AUTH_INITIALIZED__) return;
    window.__HF_AUTH_INITIALIZED__ = true;
    window.__HF_AUTH_CHECK_DONE__ = false;
    document.documentElement.classList.add('nm-auth-locked');
    createAuthGate();
    renderAuthGate('loading');
    loadActivationConfig();
    checkAuthStatus(false);
  }

  function startBootSplash() {
    if (window.__NM_BOOT_COMPLETED__) return;
    try {
      if (window.NetMirrorNative && window.NetMirrorNative.isBootSplashComplete &&
          window.NetMirrorNative.isBootSplashComplete()) {
        window.__NM_BOOT_COMPLETED__ = true;
        return;
      }
    } catch (e) {}
    if (document.getElementById('nm-boot-splash') || !document.documentElement) return;
    const splash = document.createElement('div');
    splash.id = 'nm-boot-splash';
    splash.setAttribute('role', 'status');
    splash.setAttribute('aria-live', 'polite');
    splash.setAttribute('aria-label', 'Harry Flix loading');
    splash.innerHTML = `
      <div class="nm-boot-mark" aria-hidden="true">H</div>
      <div class="nm-boot-name">HARRY FLIX</div>
      <div class="nm-boot-progress" aria-hidden="true"><span></span></div>
      <div class="nm-boot-status" id="nm-boot-status">Getting things ready</div>
    `;
    (document.body || document.documentElement).appendChild(splash);
    setTimeout(function () {
      const status = document.getElementById('nm-boot-status');
      if (status && !window.__NM_BOOT_UI_READY__) {
        status.textContent = 'Still connecting to the service…';
      }
    }, 7500);
  }

  function releaseBootSplashWhenReady() {
    if (!window.__NM_BOOT_UI_READY__ || window.__NM_BOOT_COMPLETED__) return;
    const readyAt = Number(window.__NM_BOOT_READY_AT__) || Date.now();
    const remaining = Math.max(0, 5000 - (Date.now() - readyAt));
    if (remaining > 0) {
      clearTimeout(window.__NM_BOOT_RELEASE_TIMER__);
      window.__NM_BOOT_RELEASE_TIMER__ = setTimeout(releaseBootSplashWhenReady, remaining);
      return;
    }
    if (!window.__HF_AUTH_CHECK_DONE__) {
      clearTimeout(window.__NM_BOOT_RELEASE_TIMER__);
      window.__NM_BOOT_RELEASE_TIMER__ = setTimeout(releaseBootSplashWhenReady, 250);
      return;
    }

    window.__NM_BOOT_COMPLETED__ = true;
    try {
      if (window.NetMirrorNative && window.NetMirrorNative.hideBootSplash) {
        window.NetMirrorNative.hideBootSplash();
      }
    } catch (e) {}
    const splash = document.getElementById('nm-boot-splash');
    if (splash) {
      splash.classList.add('nm-boot-splash-exit');
      setTimeout(function () { splash.remove(); }, 300);
    }
    if (window.__NM_BOOT_OBSERVER__) {
      window.__NM_BOOT_OBSERVER__.disconnect();
      window.__NM_BOOT_OBSERVER__ = null;
    }
    if (window.__HF_AUTHENTICATED__) unlockApp();
  }

  function tryCompleteBootWhenUiExists() {
    if (!document.body) return;
    createSettingsDOM();
    setupProfileClickHook();
    setupBottomNav();
    if (!document.querySelector('.bottom-navigation-container')) return;
    const mainContent = document.querySelector('.tray-container') ||
                        document.querySelector('#main') ||
                        document.querySelector('.content');
    if (!mainContent || !mainContent.children.length) return;
    createFloatingDock();
    if (!document.getElementById('nm-floating-dock') || !document.getElementById('nm-settings-screen')) return;

    if (window.__NM_BOOT_COMPLETED__) {
      if (window.__NM_BOOT_OBSERVER__) {
        window.__NM_BOOT_OBSERVER__.disconnect();
        window.__NM_BOOT_OBSERVER__ = null;
      }
      return;
    }

    if (!window.__NM_BOOT_UI_READY__) {
      window.__NM_BOOT_UI_READY__ = true;
      window.__NM_BOOT_READY_AT__ = Date.now();
    }
    if (window.__NM_BOOT_OBSERVER__) {
      window.__NM_BOOT_OBSERVER__.disconnect();
      window.__NM_BOOT_OBSERVER__ = null;
    }
    releaseBootSplashWhenReady();
  }

  function watchBootUiReadiness() {
    if (document.documentElement && !window.__NM_BOOT_OBSERVER__ && typeof MutationObserver !== 'undefined') {
      window.__NM_BOOT_OBSERVER__ = new MutationObserver(tryCompleteBootWhenUiExists);
      window.__NM_BOOT_OBSERVER__.observe(document.documentElement, { childList: true, subtree: true });
    }
    tryCompleteBootWhenUiExists();
  }

  // ==========================================
  // 12. INITIALIZATION
  // ==========================================
  function init() {
    startBootSplash();
    startAuthGate();
    applyThemeClasses(false);
    applyBlurIntensity(getBlurIntensityPx());
    applyTransparencyIntensity(getTransparencyPct());
    neutralizeLegacyRotation();
    syncPlayerOrientationClasses();
    installBackHandler();
    ensureToast();
    checkAndBypassAd();
    createSettingsDOM();
    createFloatingDock();
    setupProfileClickHook();
    setupBottomNav();
    setupPlayerNavSync();
    setupSiteIntegrations();
    setupSystemThemeWatcher();
    watchBootUiReadiness();
  }

  startBootSplash();
  startAuthGate();
  installBackHandler();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.addEventListener('load', function () {
    init();
    setTimeout(installBackHandler, 400);
    setTimeout(installBackHandler, 1500);
  });
})();
