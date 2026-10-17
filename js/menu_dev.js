verificarSesion();

/*=========================================
  VARIABLES GLOBALES
=========================================*/

const developerEmpty = document.getElementById("developerEmpty");

const moduleButtons = document.querySelectorAll(".module-btn");

const developerModules = document.querySelectorAll(".developer-module");

/*=========================================
  TARJETAS DE ESTADO
=========================================*/

const statSystemStatus = document.getElementById("statSystemStatus");

const statStorageItems = document.getElementById("statStorageItems");

const statLogsCount = document.getElementById("statLogsCount");

const statBackupCount = document.getElementById("statBackupCount");

/*=========================================
  BOTONES DEL MENÚ
=========================================*/

const systemBtn = document.getElementById("systemBtn");

const storageBtn = document.getElementById("storageBtn");

const logsBtn = document.getElementById("logsBtn");

const securityBtn = document.getElementById("securityBtn");

const backupBtn = document.getElementById("backupBtn");

/*=========================================
  MÓDULOS
=========================================*/

const systemModule = document.getElementById("systemModule");

const storageModule = document.getElementById("storageModule");

const logsModule = document.getElementById("logsModule");

const securityModule = document.getElementById("securityModule");

const backupModule = document.getElementById("backupModule");

/*=========================================
  SISTEMA
=========================================*/

const systemEmpty = document.getElementById("systemEmpty");

const systemContent = document.getElementById("systemContent");

const startSystemBtn = document.getElementById("startSystemBtn");

const restartBtn = document.getElementById("restartBtn");

const downloadLogsBtn = document.getElementById("downloadLogsBtn");

const serverStatus = document.getElementById("serverStatus");

const apiStatus = document.getElementById("apiStatus");

const databaseStatus = document.getElementById("databaseStatus");

const uptimeStatus = document.getElementById("uptimeStatus");

const lastRestart = document.getElementById("lastRestart");

/*=========================================
  DATOS LOCALES
=========================================*/

const storageEmpty = document.getElementById("storageEmpty");

const storageContent = document.getElementById("storageContent");

const loadStorageBtn = document.getElementById("loadStorageBtn");

const refreshStorageBtn = document.getElementById("refreshStorageBtn");

const storageItems = document.getElementById("storageItems");

const storageSize = document.getElementById("storageSize");

const storageList = document.getElementById("storageList");

/*=========================================
  REGISTROS
=========================================*/

const logsEmpty = document.getElementById("logsEmpty");

const logsContent = document.getElementById("logsContent");

const logsList = document.getElementById("logsList");

const clearLogsBtn = document.getElementById("clearLogsBtn");

/*=========================================
  SEGURIDAD
=========================================*/

const securityEmpty = document.getElementById("securityEmpty");

const securityContent = document.getElementById("securityContent");

const securityDate = document.getElementById("securityDate");

const securityStatus = document.getElementById("securityStatus");

const securityAttempts = document.getElementById("securityAttempts");

const securityAuth = document.getElementById("securityAuth");

const startSecurityBtn = document.getElementById("startSecurityBtn");

const registerSecurityBtn = document.getElementById("registerSecurityBtn");

/*=========================================
  RESPALDOS
=========================================*/

const backupEmpty = document.getElementById("backupEmpty");

const backupContent = document.getElementById("backupContent");

const backupDate = document.getElementById("backupDate");

const backupVersion = document.getElementById("backupVersion");

const backupHistoryList = document.getElementById("backupHistoryList");

const startBackupBtn = document.getElementById("startBackupBtn");

const createBackupBtn = document.getElementById("createBackupBtn");

/*=========================================
  ACTUALIZAR TARJETAS DE ESTADO
=========================================*/

function updateDeveloperStats() {

    /* Estado del servidor */

    const systemStarted =
        localStorage.getItem("systemStarted") === "true";

    statSystemStatus.textContent =
        systemStarted ? "En línea" : "Fuera de línea";

    /* Datos locales */

    statStorageItems.textContent =
        `${localStorage.length} registros`;

    /* Registros */

    const logs = JSON.parse(

        localStorage.getItem("developerLogs")

    ) || [];

    statLogsCount.textContent =
        `${logs.length} eventos`;

    /* Respaldos */

    const backups = JSON.parse(

        localStorage.getItem("backupHistory")

    ) || [];

    statBackupCount.textContent =
        `${backups.length} copias`;

}
/*=========================================
  OCULTAR MÓDULOS
=========================================*/

function hideModules() {

    developerModules.forEach(module => {

        module.style.display = "none";

    });

    developerEmpty.style.display = "flex";

}

/*=========================================
  OCULTAR CONTENIDOS
=========================================*/

function hideModuleContents() {

    systemEmpty.style.display = "flex";
    systemContent.style.display = "none";

    storageEmpty.style.display = "flex";
    storageContent.style.display = "none";

    logsEmpty.style.display = "flex";
    logsContent.style.display = "none";

    securityEmpty.style.display = "flex";
    securityContent.style.display = "none";

    backupEmpty.style.display = "flex";
    backupContent.style.display = "none";

}

/*=========================================
  LIMPIAR BOTONES
=========================================*/

function clearButtons() {

    moduleButtons.forEach(button => {

        button.classList.remove("active");

    });

}

/*=========================================
  MOSTRAR MÓDULO
=========================================*/

function showModule(button, module) {

    hideModules();

    hideModuleContents();

    developerEmpty.style.display = "none";

    clearButtons();

    button.classList.add("active");

    module.style.display = "block";

}

/*=========================================
  INICIAR SISTEMA
=========================================*/

function startSystem() {

    const restartDate =
        new Date().toISOString();

    localStorage.setItem(
        "systemStarted",
        "true"
    );

    localStorage.setItem(
        "lastRestart",
        restartDate
    );

    lastRestart.textContent =
        restartDate;

    loadSystemStatus();

    uptimeStatus.textContent = getUptime();

    addLog(
        "Sistema iniciado."
    );

}

/*=========================================
  REINICIAR SERVICIOS
=========================================*/

function restartServices() {

    if (!confirm(
        "¿Desea reiniciar los servicios del sistema?"
    )) return;

    startSystem();

    alert(
        "Los servicios fueron reiniciados correctamente."
    );

    addLog(
        "Servicios reiniciados."
    );

}

/*=========================================
  DESCARGAR REGISTROS
=========================================*/

function downloadLogs() {

    const logs = JSON.parse(

        localStorage.getItem("developerLogs")

    ) || [];

    const report = `SERENITY CONFORT
========================================

REPORTE DEL PANEL DE DESARROLLADOR

Fecha de generación:
${new Date().toLocaleString("es-CO")}

----------------------------------------
ESTADO DEL SISTEMA
----------------------------------------

Servidor:
${serverStatus.textContent}

API:
${apiStatus.textContent}

Base de datos:
${databaseStatus.textContent}

Tiempo activo:
${uptimeStatus.textContent}

Último reinicio:
${lastRestart.textContent}

----------------------------------------
ESTADÍSTICAS
----------------------------------------

Registros almacenados:
${logs.length}

Datos locales:
${localStorage.length}

Respaldos:
${JSON.parse(localStorage.getItem("backupHistory") || "[]").length}

----------------------------------------
HISTORIAL DE EVENTOS
----------------------------------------

${logs.length
            ? logs.map(log =>
                `• ${log.date}
  ${log.message}`
            ).join("\n\n")
            : "No existen registros disponibles."}
`;

    const file = new Blob(
        [report],
        { type: "text/plain" }
    );

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;

    link.download = "reporte_serenity_confort.txt";

    link.click();

    URL.revokeObjectURL(url);

    addLog("Reporte del sistema descargado.");

}

/*=========================================
  CREAR RESPALDO
=========================================*/

function createBackup() {

    const backupDate =
        new Date().toISOString();

    const backup = {

        date: backupDate,

        version: "v1.0"

    };

    localStorage.setItem(

        "lastBackup",

        JSON.stringify(backup)

    );

    const history = JSON.parse(

        localStorage.getItem("backupHistory")

    ) || [];

    history.unshift(backup);

    localStorage.setItem(

        "backupHistory",

        JSON.stringify(history)

    );

    loadBackupStatus();

    alert("El respaldo fue creado correctamente.");

    addLog("Se creó un nuevo respaldo.");

}

/*=========================================
  CALCULAR TIEMPO ACTIVO
=========================================*/

function getUptime() {

    const restart = localStorage.getItem("lastRestart");

    if (!restart) {

        return "Indeterminado";

    }

    const start = new Date(restart);

    const now = new Date();

    const diff = now - start;

    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) {

        return "Hace unos segundos";

    }

    if (minutes < 60) {

        return `Hace ${minutes} min`;

    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {

        return `Hace ${hours} h`;

    }

    const days = Math.floor(hours / 24);

    return `Hace ${days} día${days > 1 ? "s" : ""}`;

}

/*=========================================
  CARGAR ESTADO DEL SISTEMA
=========================================*/

function loadSystemStatus() {

    const systemStarted =
        localStorage.getItem("systemStarted") === "true";

    const restart =
        localStorage.getItem("lastRestart");

    if (restart) {

        lastRestart.textContent =
            new Date(restart).toLocaleString("es-CO");

    } else {

        lastRestart.textContent = "Nunca";

    }

    if (systemStarted) {

        serverStatus.textContent = "En línea";
        apiStatus.textContent = "En línea";
        databaseStatus.textContent = "En línea";
        uptimeStatus.textContent = getUptime();

    } else {

        serverStatus.textContent = "Fuera de línea";
        apiStatus.textContent = "Fuera de línea";
        databaseStatus.textContent = "Fuera de línea";
        uptimeStatus.textContent = "Indeterminado";

    }

    updateSystemView();

}

/*=========================================
  CARGAR SEGURIDAD
=========================================*/

function loadSecurityStatus() {

    const securityStarted =
        localStorage.getItem("securityStarted") === "true";

    if (!securityStarted) {

        securityEmpty.style.display =
            "flex";

        securityContent.style.display =
            "none";

        return;

    }

    securityEmpty.style.display =
        "none";

    securityContent.style.display =
        "block";

    const lastAccess =
        localStorage.getItem("lastSecurityAccess");

    securityDate.textContent =
        lastAccess
            ? new Date(lastAccess).toLocaleString("es-CO")
            : "Nunca";

    securityStatus.textContent =
        localStorage.getItem("securityStatus") || "Desconocido";

    securityAttempts.textContent =
        localStorage.getItem("securityAttempts") || "0";

    securityAuth.textContent =
        localStorage.getItem("securityAuth") || "Sin información";

}
/*=========================================
  CARGAR RESPALDOS
=========================================*/

function loadBackupStatus() {

    const backup = JSON.parse(

        localStorage.getItem("lastBackup")

    );

    const history = JSON.parse(

        localStorage.getItem("backupHistory")

    ) || [];

    if (!backup) {

        backupEmpty.style.display = "flex";

        backupContent.style.display = "none";

        return;

    }

    backupEmpty.style.display = "none";

    backupContent.style.display = "block";

    backupDate.textContent =
        new Date(backup.date).toLocaleString("es-CO");

    backupVersion.textContent =
        backup.version;

    backupHistoryList.innerHTML = "";

    history.forEach((item, index) => {

        backupHistoryList.innerHTML += `

        <li class="activity-item">

            <span class="activity-dot success"></span>

            <div class="activity-info">

                <strong>

                    Respaldo #${history.length - index}

                </strong>

                <span class="activity-meta">

                    ${item.version} • ${new Date(item.date).toLocaleString("es-CO")}

                </span>

            </div>

        </li>

    `;

    });

    updateDeveloperStats();

}

/*=========================================
  ACTUALIZAR VISTA DEL SISTEMA
=========================================*/

function updateSystemView() {

    const systemStarted =
        localStorage.getItem("systemStarted") === "true";

    if (systemStarted) {

        systemEmpty.style.display =
            "none";

        systemContent.style.display =
            "block";

    } else {

        systemEmpty.style.display =
            "flex";

        systemContent.style.display =
            "none";

    }

    updateDeveloperStats();

}

/*=========================================
  CARGAR DATOS LOCALES
=========================================*/

function loadStorageInfo() {

    const storageLoaded =
        localStorage.getItem("storageLoaded") === "true";

    if (!storageLoaded) {

        storageEmpty.style.display =
            "flex";

        storageContent.style.display =
            "none";

        return;

    }

    storageEmpty.style.display =
        "none";

    storageContent.style.display =
        "block";

    const totalItems =
        localStorage.length;

    let totalBytes = 0;

    for (let i = 0; i < totalItems; i++) {

        const key =
            localStorage.key(i);

        const value =
            localStorage.getItem(key);

        totalBytes +=
            key.length + value.length;

    }

    storageItems.textContent =
        totalItems;

    storageSize.textContent =
        `${(totalBytes / 1024).toFixed(2)} KB`;

    storageList.innerHTML = "";

    for (let i = 0; i < totalItems; i++) {

        const key = localStorage.key(i);

        const value = localStorage.getItem(key);

        totalBytes += key.length + value.length;

        let title = key;
        let description = value;

        let icon = "circle";

        let colorClass = "storage-blue";

        switch (key) {

            case "systemStarted":

                icon = "server";

                colorClass = "storage-blue";

                title = "Estado del sistema";

                description =
                    value === "true"
                        ? "Iniciado correctamente"
                        : "Fuera de línea";

                break;

            case "storageLoaded":

                icon = "hard-drive";

                colorClass = "storage-indigo";

                title = "Datos locales";

                description =
                    value === "true"
                        ? "Información cargada"
                        : "Sin cargar";

                break;

            case "theme":

                icon = "palette";

                colorClass = "storage-purple";

                title = "Tema";

                description =
                    value === "dark"
                        ? "Modo oscuro"
                        : "Modo claro";

                break;

            case "lastRestart":

                icon = "refresh-cw";

                colorClass = "storage-yellow";

                title = "Último reinicio";

                description = new Date(value).toLocaleString("es-CO");

                break;

            case "lastBackup":

                icon = "database-backup";

                colorClass = "storage-green";

                title = "Último respaldo";

                description =
                    new Date(
                        JSON.parse(value).date
                    ).toLocaleString("es-CO");

                break;

            case "backupHistory":

                icon = "archive";

                colorClass = "storage-green";

                title = "Copias de seguridad";

                description =
                    `${JSON.parse(value).length} respaldos disponibles`;

                break;

            case "securityStarted":

                icon = "shield-check";

                colorClass = "storage-cyan";

                title = "Protección";

                description =
                    value === "true"
                        ? "Protegida"
                        : "Desactivada";

                break;

            case "securityStatus":

                icon = "shield";

                colorClass = "storage-cyan";

                title = "Estado de seguridad";

                description = value;

                break;

            case "securityAuth":

                icon = "lock-keyhole";

                colorClass = "storage-cyan";

                title = "Autenticación";

                description = value;

                break;

            case "securityAttempts":

                icon = "triangle-alert";

                colorClass = "storage-cyan";

                title = "Intentos fallidos";

                description = value;

                break;

            case "lastSecurityAccess":

                icon = "calendar-clock";

                colorClass = "storage-cyan";

                title = "Último acceso";

                description = value;

                break;

            case "developerLogs":

                icon = "scroll-text";

                colorClass = "storage-orange";

                title = "Historial de eventos";

                description =
                    `${JSON.parse(value).length} registros almacenados`;

                break;

            default:

                continue;

        }

        storageList.innerHTML += `

            <li class="storage-item">

                <div class="storage-icon ${colorClass}">

                    <i data-lucide="${icon}"></i>

                </div>

                <div class="storage-text">

                    <span class="storage-title">

                        ${title}

                    </span>

                    <strong class="storage-value">

                        ${description}

                    </strong>

                </div>

            </li>

        `;

    }

    lucide.createIcons();

    updateDeveloperStats();

}

/*=========================================
  CARGAR ALMACENAMIENTO
=========================================*/

function startStorage() {

    localStorage.setItem(
        "storageLoaded",
        "true"
    );

    loadStorageInfo();

    addLog(
        "Datos locales cargados."
    );

}

/*=========================================
  REGISTRAR ACCESO DE SEGURIDAD
=========================================*/

function registerSecurityAccess() {

    const accessDate =
        new Date().toISOString();

    localStorage.setItem(
        "securityStarted",
        "true"
    );

    localStorage.setItem(
        "lastSecurityAccess",
        accessDate
    );

    localStorage.setItem(
        "securityStatus",
        "Protegido"
    );

    localStorage.setItem(
        "securityAttempts",
        "0"
    );

    localStorage.setItem(
        "securityAuth",
        "Correcta"
    );

    loadSecurityStatus();

    addLog(
        "Acceso de seguridad registrado."
    );

}

/*=========================================
  REGISTRAR EVENTO
=========================================*/

function addLog(message) {

    const logs = JSON.parse(

        localStorage.getItem("developerLogs")

    ) || [];

    logs.unshift({

        date: new Date().toLocaleString("es-CO"),

        message

    });

    localStorage.setItem(

        "developerLogs",

        JSON.stringify(logs)

    );

    updateDeveloperStats();

}

/*=========================================
  CARGAR REGISTROS
=========================================*/

function loadLogs() {

    const logs = JSON.parse(

        localStorage.getItem("developerLogs")

    ) || [];

    logsList.innerHTML = "";

    if (!logs.length) {

        logsEmpty.style.display = "flex";

        logsContent.style.display = "none";

        return;

    }

    logsEmpty.style.display = "none";

    logsContent.style.display = "block";

    logs.forEach(log => {

        logsList.innerHTML += `

        <li class="activity-item">

            <span class="activity-dot info"></span>

            <div class="activity-info">

                <strong>

                    ${log.message}

                </strong>

                <span class="activity-meta">

                    ${log.date}

                </span>

            </div>

        </li>

    `;

    });

    updateDeveloperStats();

}

/*=========================================
  LIMPIAR REGISTROS
=========================================*/

function clearLogs() {

    if (!confirm(

        "¿Desea eliminar todos los registros?"

    )) return;

    localStorage.removeItem(

        "developerLogs"

    );

    loadLogs();

    updateDeveloperStats();

}

/*=========================================
  EVENTOS
=========================================*/

systemBtn.addEventListener("click", () => {

    showModule(systemBtn, systemModule);

    loadSystemStatus();

});

storageBtn.addEventListener("click", () => {

    showModule(storageBtn, storageModule);

    loadStorageInfo();

});

logsBtn.addEventListener("click", () => {

    showModule(logsBtn, logsModule);

    loadLogs();

});

clearLogsBtn.addEventListener("click", () => {

    clearLogs();

});

securityBtn.addEventListener("click", () => {

    showModule(
        securityBtn,
        securityModule
    );

    loadSecurityStatus();

});

backupBtn.addEventListener("click", () => {

    showModule(
        backupBtn,
        backupModule
    );

    loadBackupStatus();

});

restartBtn.addEventListener("click", () => {

    restartServices();

});

downloadLogsBtn.addEventListener("click", () => {

    downloadLogs();

});

refreshStorageBtn.addEventListener("click", () => {

    loadStorageInfo();

});

startSystemBtn.addEventListener("click", () => {

    startSystem();

});

loadStorageBtn.addEventListener("click", () => {

    startStorage();

});

startBackupBtn.addEventListener("click", () => {

    createBackup();

});

createBackupBtn.addEventListener("click", () => {

    createBackup();

});

startSecurityBtn.addEventListener("click", () => {

    registerSecurityAccess();

});

registerSecurityBtn.addEventListener("click", () => {

    registerSecurityAccess();

});

/*=========================================
  ACTUALIZAR TIEMPO ACTIVO
=========================================*/

setInterval(() => {

    if (localStorage.getItem("systemStarted") === "true") {

        uptimeStatus.textContent = getUptime();

    }

}, 60000);

/*=========================================
  INICIALIZACIÓN
=========================================*/

updateDeveloperStats();

hideModules();

developerEmpty.style.display = "flex";

loadSystemStatus();

loadBackupStatus();