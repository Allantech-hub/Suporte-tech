tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                // Cores Semânticas Dinâmicas mapeadas para Variáveis CSS (Suporte nativo ao Modo Dark)
                "background": "var(--color-background, #f9faf5)",
                "on-background": "var(--color-on-background, #1a1c1a)",
                "surface": "var(--color-surface, #ffffff)",
                "on-surface": "var(--color-on-surface, #1a1c1a)",
                "surface-container-low": "var(--color-surface-container-low, #f3f4f0)",
                "on-surface-variant": "var(--color-on-surface-variant, #44474c)",
                "outline-variant": "var(--color-outline-variant, #c4c6cc)",
                "primary-container": "var(--color-primary-container, #0f1c2c)",
                "on-primary-container": "var(--color-on-primary-container, #778598)",
                "secondary-container": "var(--color-secondary-container, #c2dcff)",
                "on-secondary-container": "var(--color-on-secondary-container, #48617e)",
                
                // Cores Fixas Secundárias
                "primary": "#000000",
                "on-primary": "#ffffff",
                "secondary": "#47607e",
                "on-secondary": "#ffffff",
                "error": "#ba1a1a",
                "on-error": "#ffffff",
                "error-container": "#ffdad6",
                "on-error-container": "#93000a",
                "surface-variant": "#e2e3df",
                "surface-dim": "#d9dad6",
                "primary-fixed": "#d6e4f9",
                "on-primary-fixed": "#0f1c2c",
                "on-primary-fixed-variant": "#3a4859"
            },
            "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            "spacing": {
                "gutter": "16px",
                "component-gap": "12px",
                "base": "8px",
                "container-margin": "24px",
                "section-padding": "32px"
            },
            "fontFamily": {
                "title-sm": ["Inter"],
                "label-md": ["Inter"],
                "display-lg": ["Inter"],
                "body-md": ["Inter"],
                "headline-md": ["Inter"],
                "body-sm": ["Inter"],
                "label-bold": ["Inter"],
                "data-table": ["Inter"]
            },
            "fontSize": {
                "title-sm": ["18px", { "lineHeight": "24px", "fontWeight": "600" }],
                "label-md": ["12px", { "lineHeight": "16px", "fontWeight": "500" }],
                "display-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                "headline-md": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                "body-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                "label-bold": ["12px", { "lineHeight": "16px", "fontWeight": "700" }],
                "data-table": ["13px", { "lineHeight": "18px", "fontWeight": "400" }]
            }
        }
    }
};
