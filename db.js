const DB_NAME = "imc_app_db"

const DB_VERSION = 1

const STORE_USERS = "imc_data"


const STORE_MEASUREMENTS = "measurements"


function openDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
            const db = event.target.result;

            // Store de usuários
            if (!db.objectStoreNames.contains(STORE_USERS)) {
                const userStore = db.createObjectStore(STORE_USERS, { 
                    keyPath: "id", 
                    autoIncrement: true 
                });
                userStore.createIndex("email_unique", "email", { unique: true });
            }

            // Store de measurements (APENAS UMA VEZ)
            if (!db.objectStoreNames.contains(STORE_MEASUREMENTS)) {
                const measurementStore = db.createObjectStore(STORE_MEASUREMENTS, { 
                    keyPath: "id", 
                    autoIncrement: true 
                });
                measurementStore.createIndex("measurement_date", "measurementDate", { unique: false });
                measurementStore.createIndex("user_id", "userId", { unique: false });
            }
        }; // ← Correto: fecha arrow function + adiciona ;

        request.onsuccess = (event) => {
            resolve(event.target.result);
        };
        
        request.onerror = (event) => {
            reject(event.target.error);
        };
    });
}

async function addUser(user) {
    const db = await openDB();
    
    const transaction = db.transaction(STORE_USERS, "readwrite");
    const store = transaction.objectStore(STORE_USERS);
    const request = store.add(user);
    
    return new Promise((resolve, reject) => {
        request.onsuccess = (event) => {
            db.close();  // ✅ Fecha após sucesso
            resolve(event.target.result);
        };
        
        request.onerror = (event) => {
            db.close();  // ✅ Fecha em caso de erro
            reject(event.target.error);
        };
        
        // ✅ Opcional: garante fechamento
        transaction.oncomplete = () => db.close();
        transaction.onerror = () => db.close();
    });
}




async function getUserById(id) {
    const db = await openDB()
    return new Promise(function (resolve, reject) {
        const transaction = db.transaction(STORE_USERS, "readonly")
        const store = transaction.objectStore(STORE_USERS);
        const request = store.get(id)

        request.onsuccess = event => {
            resolve(event.target.result)
        }

        request.onerror = event => {
            reject(event.target.error)

        }

        transaction.oncomplete = () => {
            db.close()


        }
    }

    )

}



// async function getUserByEmail(email) {
//     const db = await openDB();

//     return new Promise(function (resolve, reject) {


//         const users = await db.get(user_ID)

//         const Email = document.getElementById("email");
//         const PegarSenha = document.getElementById("password");
//         const VerificarSenha = document.getElementById("senha");

//         if (VerificarSenha === PegarSenha) {
//             mensagem.textContent = "Bem Vindo"
//         } else {
//             mensagem.textContent = "As senhas não são iguais"
//         }

//     });

// }


//listar emails
async function getUserByEmail(email) {
    const db = await openDB();

    return new Promise(function (resolve, reject) {
        const db_transaction = db.transaction(STORE_USERS, "readonly");
        const store = db_transaction.objectStore(STORE_USERS)
        const index = store.index("email_unique");
        const request = index.get(email);
        request.onsuccess = event => {
            resolve(event.target.result)
        }

        request.onerror = event => {
            reject(event.target.error)

        }

        db_transaction.oncomplete = () =>
            db.close()
    }
    )
}



//criando imc
async function addImc(measurements) {
    const db = await openDB();

    return new Promise(function (resolve, reject) {
        const transaction = indexedDB.open(STORE_MEASUREMENTS, "reaonly")
        const store = transaction.objectStore(STORE_MEASUREMENTS)
        const request = store.add(measurements);

        request.onsuccess = event => {
            resolve(event.target.result)
        }

        request.onerror = event => {
            reject(event.target.error)

        }

        transaction.oncomplete = () => {
            db.close()
        }

    }

    )
}





//listando por ID o IMC
async function getIMCById(id) {
    const db = await openDB();

    return new Promise(function (resolve, reject) {
        const db_transaction = db.transaction(STORE_MEASUREMENTS, "reaonly");
        const store = transaction.objectStore(STORE_MEASUREMENTS);
        const index = store.index("user_ID");
        const request = index.getAll(id);


        request.onsuccess = event => {
            resolve(event.target.result || [])
        }

        request.onerror = event => {
            reject(event.target.error || [])

        }

        transaction.oncomplete = () =>{ 

            db.close()
    
        }
        }
    )
}



async function deleteDatabase() {
    return new Promise(function (resolve, reject) {
        const request = indexedDB.deleteDatabase(DB_NAME);


         request.onsuccess = function()  {
            resolve(true)
        }

        request.onerror = function () {
            reject(event.target.error)

        }

        transaction.oncomplete = () =>{ 

            db.close()
    
        }

    })
}






// const btnLogin = document.getElementById("login")
// btnLogin.addEventListener("click", getUserByEmail)
