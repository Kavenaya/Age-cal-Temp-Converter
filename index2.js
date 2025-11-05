function convertTemperature() {
      const value = parseFloat(document.getElementById("tempInput").value);
      const fromUnit = document.getElementById("fromUnit").value;
      const toUnit = document.getElementById("toUnit").value;
      let convertedValue;
      if (fromUnit === toUnit) {
        document.getElementById("result").innerText = `Converted Temperature: ${value} ${toUnit}`;
        return;
      }
      let tempIn;
      switch (fromUnit) {
        case "celsius":
          tempIn = value;
          break;
        case "fahrenheit":
          tempIn = (value - 32) * 5 / 9;
          break;
        case "kelvin":
          tempIn = value - 273.15;
          break;
        default:
          alert("Invalid unit");
          return;
      }
      switch (toUnit) {
        case "celsius":
          convertedValue = tempIn;
          break;
        case "fahrenheit":
          convertedValue = (tempIn * 9 / 5) + 32;
          break;
        case "kelvin":
          convertedValue = tempIn + 273.15;
          break;
        default:
          alert("Invalid unit");
          return;
      }
      document.getElementById("result").innerText =`Converted Temperature: ${convertedValue.toFixed(2)} ${toUnit.charAt(0).toUpperCase() + toUnit.slice(1)}`;
    }
 