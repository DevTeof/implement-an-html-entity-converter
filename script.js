function convertHTML(str) {
    const toArray = str.split("");
    let newArray = [];
    
    //for &
    if(toArray.includes("&")) {
        for(let i = 0; i < toArray.length; i++) {
            if(toArray[i].includes("&")) {
                toArray[i] = "&amp;";
            }
        }
    }
    
    //for <
    if(toArray.includes("<")) {
        for(let i = 0; i < toArray.length; i++) {
            if(toArray[i].includes("<")) {
                toArray[i] = "&lt;";
            }
        }
    }
    
    //for >
    if(toArray.includes(">")) {
        for(let i = 0; i < toArray.length; i++) {
            if(toArray[i].includes(">")) {
                toArray[i] = "&gt;";
            }
        }
    }
    
    //for "
    if(toArray.includes('"')) {
        for(let i = 0; i < toArray.length; i++) {
            if(toArray[i].includes('"')) {
                toArray[i] = "&quot;";
            }
        }
    }
    
    //for '
    if(toArray.includes("'")) {
        for(let i = 0; i < toArray.length; i++) {
            if(toArray[i].includes("'")) {
                toArray[i] = "&apos;";
            }
        }
    }
    return toArray.join("");
}

//other option

/*function convertHTML(str) {
  // Map of characters to their HTML entity
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;"
  };

  // Replace any character in the map with its entity
  return str.replace(/[&<>"']/g, char => entities[char]);
}*/


console.log(convertHTML("Dolce & Gabbana"));
console.log(convertHTML("Hamburgers < Pizza < Tacos"));
console.log(convertHTML("Sixty > twelve"));
console.log(convertHTML('Stuff in "quotation marks"'));
console.log(convertHTML("Schindler's List"));
console.log(convertHTML("<>"));
console.log(convertHTML("abc"));
