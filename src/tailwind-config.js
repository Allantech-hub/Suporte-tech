tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "surface-tint": "#525f71",
                "on-tertiary-container": "#7086a1",
                "background": "#f9faf5",
                "on-secondary-fixed-variant": "#2f4865",
                "surface-container-high": "#e8e8e4",
                "on-primary-fixed-variant": "#3a4859",
                "surface-container-low": "#f3f4f0",
                "secondary-container": "#c2dcff",
                "tertiary": "#000000",
                "inverse-on-surface": "#f0f1ed",
                "primary-fixed-dim": "#bac8dc",
                "on-tertiary-fixed": "#031d34",
                "secondary-fixed-dim": "#afc9ea",
                "secondary-fixed": "#d1e4ff",
                "outline": "#74777d",
                "inverse-surface": "#2f312e",
                "inverse-primary": "#bac8dc",
                "on-error-container": "#93000a",
                "on-surface": "#1a1c1a",
                "on-secondary": "#ffffff",
                "primary-fixed": "#d6e4f9",
                "on-tertiary": "#ffffff",
                "on-secondary-fixed": "#001d36",
                "secondary": "#47607e",
                "surface-dim": "#d9dad6",
                "on-tertiary-fixed-variant": "#334861",
                "on-primary-fixed": "#0f1c2c",
                "on-surface-variant": "#44474c",
                "surface-variant": "#e2e3df",
                "surface-container": "#edeeea",
                "tertiary-fixed": "#d1e4ff",
                "surface-bright": "#f9faf5",
                "on-background": "#1a1c1a",
                "on-primary-container": "#778598",
                "outline-variant": "#c4c6cc",
                "on-secondary-container": "#48617e",
                "on-primary": "#ffffff",
                "tertiary-fixed-dim": "#b2c8e7",
                "primary-container": "#0f1c2c",
                "primary": "#000000",
                "on-error": "#ffffff",
                "surface-container-lowest": "#ffffff",
                "surface": "#f9faf5",
                "error": "#ba1a1a",
                "surface-container-highest": "#e2e3df",
                "tertiary-container": "#031d34",
                "error-container": "#ffdad6"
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
