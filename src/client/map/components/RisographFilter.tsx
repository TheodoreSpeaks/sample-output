import { Component } from "solid-js";

/**
 * RisographFilter component applies a risograph-inspired aesthetic to the map
 * through CSS filters and overlays to create a vintage print look
 */
const RisographFilter: Component = () => {
  return (
    <style>{`
      /* Risograph-inspired map styling */
      .leaflet-container {
        /* Add slight texture and color shift for risograph effect */
        filter: saturate(1.2) contrast(1.1);
        background-color: #fef9f3 !important;
      }

      /* Style the map tiles with risograph colors */
      .leaflet-tile-pane {
        /* Add color overlay for vintage print look */
        mix-blend-mode: multiply;
        opacity: 0.9;
      }

      /* Customize marker colors for risograph palette */
      .leaflet-marker-icon {
        filter: hue-rotate(10deg) saturate(1.3);
      }

      /* Style popups with risograph aesthetic */
      .leaflet-popup-content-wrapper {
        background: linear-gradient(135deg, #fff9e6 0%, #ffe6e6 100%);
        border: 2px solid #d4a5a5;
        border-radius: 8px;
        box-shadow: 4px 4px 0px rgba(212, 165, 165, 0.3);
        font-family: inherit;
      }

      .leaflet-popup-tip {
        background: #fff9e6;
        border: 2px solid #d4a5a5;
        border-top: none;
        border-right: none;
      }

      /* Add grain texture overlay for print effect */
      .leaflet-container::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-image:
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 0, 0, 0.02) 2px,
            rgba(0, 0, 0, 0.02) 4px
          ),
          repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(0, 0, 0, 0.02) 2px,
            rgba(0, 0, 0, 0.02) 4px
          );
        pointer-events: none;
        z-index: 1000;
        mix-blend-mode: overlay;
      }

      /* Risograph color palette classes */
      .riso-red {
        color: #ff4844;
      }

      .riso-blue {
        color: #0078bf;
      }

      .riso-yellow {
        color: #ffb511;
      }

      .riso-green {
        color: #00a86b;
      }

      /* Apply risograph aesthetic to zoom controls */
      .leaflet-control-zoom {
        border: 2px solid #d4a5a5 !important;
        border-radius: 4px !important;
        overflow: hidden;
        box-shadow: 3px 3px 0px rgba(212, 165, 165, 0.3) !important;
      }

      .leaflet-control-zoom a {
        background-color: #fff9e6 !important;
        border-bottom: 2px solid #d4a5a5 !important;
        color: #8b4545 !important;
        font-weight: bold;
      }

      .leaflet-control-zoom a:hover {
        background-color: #ffe6e6 !important;
      }

      .leaflet-control-zoom a:last-child {
        border-bottom: none !important;
      }
    `}</style>
  );
};

export default RisographFilter;
