const hexToRgb = function (hex) {
  if (hex.length <= 5) {
    let alpha = "";

    if (hex.length === 5) {
      alpha = hex[4] + hex[4];
    }

    hex = "#" + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3] + alpha;
  }

  if (hex.length === 7) {
    hex = hex + "ff";
  }

  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
        a: parseInt(result[4], 16),
      }
    : {
        r: null,
        g: null,
        b: null,
        a: null,
      };
};

const getHoverColor = function (colorHex) {
  if (String(colorHex).indexOf("rgb") > -1) {
    const colors = colorHex.substring(4, colorHex.length - 1).split(",");
    const r = Number(colors[0].trim());
    const g = Number(colors[1].trim());
    const b = Number(colors[2].trim());
    let a = null;
    if (colors.length == 4) {
      a = colors[3].trim();
    }
    if (!a) {
      a = parseInt("ff", 16);
    }
    return "#" + r.toString(16) + g.toString(16) + b.toString(16) + (a - 50).toString(16);
  } else {
    const { r, g, b, a } = hexToRgb(colorHex);
    if (r === null || g === null || a === null || b === null) {
      return colorHex;
    }

    return "#" + r.toString(16) + g.toString(16) + b.toString(16) + (a - 50).toString(16);
  }
};

export { hexToRgb, getHoverColor };
