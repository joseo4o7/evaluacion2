const arrHobbies = [];

function agregar() {
    const input = document.getElementById("hobby");
    const hobby = input.value;

    if (hobby.trim() !== "") {
        arrHobbies.push(hobby);
        listarHobbies();
        input.value = ""; 
        input.focus();
    }
}


function listarHobbies () {
    const ul = document.getElementById("lista-hobbies");
    ul.innerHTML = "";
    for (let index = 0; index < arrHobbies.length; index++) {
        const element = arrHobbies[index];
        const li = document.createElement("li");
        li.innerText = element;
        li.className = "list-group-item";
        ul.appendChild(li);
    }
}

function validar() {
    // retorna true en caso de que el formulario completo sea valido
    // y false en caso contrario
    
    const returnUsername = validarUsername();
    const returnPassword = validarPassword();
    const returnRePassword = validarRePassword();
    const returnEmail = validarEmail();
    const returnDireccion = validarDireccion();
    const returnComuna = validarComuna();
    const returnWeb = validarWeb();
    const returnTelefono = validarTelefono();
    const returnHobbies = validarHobbies();
    
    return returnUsername && returnPassword && returnRePassword &&
           returnEmail && returnDireccion && 
           returnTelefono &&  returnHobbies && returnWeb && returnComuna;
}


function validarEmail() {
    const input = document.getElementById ("email");
    const email = document.getElementById("email").value;
    const divEmailMsg = document.getElementById("email-msg");
    if (email == "") {
        divEmailMsg.innerText = "El correo electrónico no puede estar vacío";
        divEmailMsg.className = "text-danger";
        divEmailMsg.hidden = false;
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    } else {
        const arroba = email.indexOf("@");
        const ultimoPunto = email.lastIndexOf(".");
        if (arroba < 1 || ultimoPunto < arroba + 2 || ultimoPunto + 2 >= email.length) {
            divEmailMsg.innerText = "El correo electrónico no es válido";
            divEmailMsg.className = "text-danger";
            divEmailMsg.hidden = false;

            input.classList.remove("is-valid");
        input.classList.add("is-invalid");
            return false;
        } else {
            divEmailMsg.innerText = "";
            divEmailMsg.hidden = true;

            input.classList.remove("is-invalid");
        input.classList.add("is-valid");
            return true;
        }
    }
}

function validarUsername() {
    const input = document.getElementById ("username");
    const username = document.getElementById("username").value;
    const divUsernameMsg = document.getElementById("username-msg");
    if (username == "") {
        divUsernameMsg.innerText = "El nombre de usuario no puede estar vacío";
        divUsernameMsg.className = "text-danger";
        divUsernameMsg.hidden = false;

        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
        


    } else {
        if (username.length < 5 || username.length > 10) {
            divUsernameMsg.innerText = "El nombre de usuario  debe tener de 5 a 10 caracteres";
            divUsernameMsg.className = "text-danger";
            divUsernameMsg.hidden = false;
            input.classList.remove("is-valid");
           input.classList.add("is-invalid");
           return false;


        } else {
            divUsernameMsg.innerText = "";
            divUsernameMsg.hidden = true;

             input.classList.remove("is-invalid");
            input.classList.add("is-valid");
            
              
        }
    
    const primera = username.charAt(0);
    if (!isNaN(primera)) {
        divUsernameMsg.innerText = "Debe comenzar con una letra";
        divUsernameMsg.className = "text-danger"
    divUsernameMsg.hidden = false;
    input.classList.remove("is-valid");
        input.classList.add("is-invalid");

        return false;
    } else {
        divUsernameMsg.innerText = ""
        divUsernameMsg.hidden =true;
   
        
    }

    
    for (let i = 0; i < username.length; i++) {
        const c = username.charAt(i);
        if (!(
            (c >= 'a' && c <= 'z') ||
            (c >= 'A' && c <= 'Z') ||
            (c >= '0' && c <= '9')
        )) {
            divUsernameMsg.innerText = "No puede tener símbolos ni acentos";
            divUsernameMsg.hidden = false;
            input.classList.remove("is-valid");
        input.classList.add("is-invalid");
            return false;
        }
    }

    
    let numerosEmpezaron = false;
    for (let i = 0; i < username.length; i++) {
        const c = username.charAt(i);

        if (!isNaN(c)) {
            numerosEmpezaron = true;
        } else {
            if (numerosEmpezaron) {
                divUsernameMsg.innerText = "Los números solo pueden ir al final";
                divUsernameMsg.hidden = false;

                input.classList.remove("is-valid");
        input.classList.add("is-invalid");
                return false;
            }
        }
    }

    divUsernameMsg.innerText = "";
    divUsernameMsg.hidden = true;
    input.classList.remove("is-invalid");
        input.classList.add("is-valid");
    return true;

    }
    
}

function validarPassword() {
    const input = document.getElementById ("password");
    const password = document.getElementById("password").value;
    const username = document.getElementById("username").value;
    const msg = document.getElementById("password-msg");

    if (password === "") {
        msg.innerText = "La contraseña es obligatoria";
        msg.hidden = false;

        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    }

    if (password.length < 3 || password.length > 6) {
        msg.innerText = "Debe tener entre 3 y 6 caracteres";
        msg.hidden = false;

        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    }

    let tieneNumero = false;
    let tieneLetra = false;

    for (let i = 0; i < password.length; i++) {
        const c = password.charAt(i);
        if (!isNaN(c)) tieneNumero = true;
        else tieneLetra = true;
    }

    if (!tieneNumero || !tieneLetra) {
        msg.innerText = "Debe tener al menos una letra y un número";
        msg.hidden = false;

        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    }

    if (username !== "" && password.includes(username)) {
    msg.innerText = "No puede contener el nombre de usuario";
    msg.hidden = false;
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
}
    

    msg.innerText = "";
    msg.hidden = true;
    input.classList.remove("is-invalid");
        input.classList.add("is-valid");
    return true;
}

function validarRePassword() {
    const input = document.getElementById ("re-password");
    const password = document.getElementById("password").value;
    const rePassword = document.getElementById("re-password").value;
    const msg = document.getElementById("re-password-msg");

    if (rePassword === "") {
        msg.innerText = "Debe confirmar la contraseña";
        msg.hidden = false;
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    }

    if (password !== rePassword) {
        msg.innerText = "Las contraseñas no coinciden";
        msg.hidden = false;
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    }

    msg.innerText = "";
    msg.hidden = true;
    input.classList.remove("is-invalid");
        input.classList.add("is-valid");
    return true;
}

function validarWeb() {
    const input = document.getElementById("web");
    const web = input.value;
    const msg = document.getElementById("web-msg");

    if (web === "") {
        msg.innerText = "La página web es obligatoria";
        msg.hidden = false;
        input.classList.add("is-invalid");
        input.classList.remove("is-valid");
        return false;
    }

    
    if (!(web.startsWith("http://") || web.startsWith("https://"))) {
        msg.innerText = "Debe comenzar con http:// o https://";
        msg.hidden = false;
        input.classList.add("is-invalid");
        input.classList.remove("is-valid");
        return false;
    }

    const punto = web.indexOf(".");
    if (punto === -1 || punto < 8) {
        msg.innerText = "Debe tener un dominio válido (ej: .com)";
        msg.hidden = false;
        input.classList.add("is-invalid");
        input.classList.remove("is-valid");
        return false;
    }

    msg.innerText = "";
    msg.hidden = true;
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    return true;
}



function validarHobbies() {
    
    const msg = document.getElementById("hobby-msg");
    

    if (arrHobbies.length < 2) {
        msg.innerText = "Debe ingresar al menos 2 aficiones";
        msg.className = "text-danger";
    
        msg.hidden = false;
        
        
        return false;
    }

    msg.innerText = "";
    msg.hidden = true;
    
    return true;

}

function validarTelefono() {
    const input = document.getElementById ("telefono");
    const telefono = document.getElementById("telefono").value;
    const divMsg = document.getElementById("telefono-msg");

    if (telefono === "") {
        divMsg.innerText = "El teléfono no puede estar vacío";
        divMsg.className = "text-danger";
        divMsg.hidden = false;

        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    } else if (telefono.length !== 9) {
        divMsg.innerText = "Debe tener 9 dígitos";
        divMsg.className = "text-danger";
        divMsg.hidden = false;
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    } else if (isNaN(telefono)) {
        divMsg.innerText = "Solo debe contener números";
        divMsg.className = "text-danger";
        divMsg.hidden = false;
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    } else {
        divMsg.innerText = "";
        divMsg.hidden = true;
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
        return true;
    }
}

function validarComuna() {
    const select = document.getElementById("comuna");
    const msg = document.getElementById("comuna-msg");

    if (select.value === "") {
        msg.innerText = "Debe seleccionar una comuna";
        msg.hidden = false;

        select.classList.remove("is-valid");
        select.classList.add("is-invalid");
        return false;
    }

    msg.innerText = "";
    msg.hidden = true;

    select.classList.remove("is-invalid");
    select.classList.add("is-valid");
    return true;
}

function validarDireccion() {
    const input = document.getElementById ("direccion");
    const direccion = document.getElementById("direccion").value;
    const divMsg = document.getElementById("direccion-msg");

    if (direccion.trim() === "") {
        divMsg.innerText = "La dirección no puede estar vacía";
        divMsg.className = "text-danger";
        divMsg.hidden = false;
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    } else {
        divMsg.innerText = "";
        divMsg.hidden = true;
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
        return true;
    }
}
function capitalizarUsername() {
    const input = document.getElementById("username");
    let valor = input.value;

    if (valor.length > 0) {
        valor = valor.charAt(0).toUpperCase() + valor.slice(1);
        input.value = valor;
    }
}