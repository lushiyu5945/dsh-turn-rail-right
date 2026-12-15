window.__ModuleLoader__.load({
  id: 'dsh-turn-rail-right',
  factory() {
    const STYLE_ATTR = 'data-dsh-turn-rail-right';
    const CSS = `
/* Anchor the rail slot to the end edge of the chat frame instead of the start edge. */
div[class$="_slot"]:has(> nav[class$="_frame"]) {
  left: auto !important;
  right: 0 !important;
  /* Inside a shared Conversation scrollport the slot is sticky in a flex
     column, where only align-self (not right) moves a static box. */
  align-self: flex-end !important;
}

/* Keep the rail visible in the end gutter even while the Session panel reserves
   its width, as long as the gutter still fits the rail. */
div[class$="_slot"]:has(> nav[class$="_frame"]) > nav[class$="_frame"] {
  display: block !important;
}

@container (width < 48px) {
  div[class$="_slot"]:has(> nav[class$="_frame"]) > nav[class$="_frame"] {
    display: none !important;
  }
}

/* Mirror the rail's 12px inset from the start edge. */
div[class$="_slot"]:has(> nav[class$="_frame"]) > nav[class$="_frame"] {
  left: auto !important;
  right: 12px !important;
}

/* Ticks grow leftwards and the keyboard focus ring hugs the tick's new edge. */
div[class$="_slot"]:has(> nav[class$="_frame"]) button[class*="_mark"]::before {
  left: auto !important;
  right: 0 !important;
  transform-origin: right center !important;
}

div[class$="_slot"]:has(> nav[class$="_frame"]) button[class*="_mark"]:focus-visible::after {
  inset: 0 0 0 auto !important;
}

/* Open the hover preview to the left of the rail. */
div[class$="_slot"]:has(> nav[class$="_frame"]) > nav[class$="_frame"] > div[role="tooltip"][class$="_preview"] {
  left: auto !important;
  right: calc(100% + 10px) !important;
  animation-name: dsh-turn-rail-right-preview-enter !important;
}

@keyframes dsh-turn-rail-right-preview-enter {
  from {
    opacity: 0;
    transform: translateX(4px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  div[class$="_slot"]:has(> nav[class$="_frame"]) > nav[class$="_frame"] > div[role="tooltip"][class$="_preview"] {
    animation: none !important;
    transition: none !important;
  }
}
`;
    return {
      inject: [],
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute(STYLE_ATTR, '');
          style.textContent = CSS;
          document.head.appendChild(style);
          return () => style.remove();
        }, 'turn-rail-right: stylesheet');
      },
    };
  },
});
