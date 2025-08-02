import {interpolate}from "../main.js"
import fs from 'fs'


// if(folderPath === null){
//         const pathFile = path.join(__dirname, 'file.txt')
//         const files = fs.readdirSync(pathFile);
//     files.forEach(file => {
//         const filePath = path.join("./data", file);
//         // Читаем содержимое файла
//         const fileContent = fs.readFileSync(filePath, 'utf-8');
//         // Парсим JSON
//         const jsonData = JSON.parse(fileContent)
//         Object.assign(route, jsonData);
//         // route.push(JSON.parse(fileContent))
//         });
//     }

function Test(){
    const {timeArray, CollisionArray, falseCollisionArray} = interpolate('src/test/example', 1, 10, 0.1, 0.01)



const CollisionArrayTrue = 
    [[3,8.466319827916491,"drone16","drone38"],[7,9.019269494932628,"drone38","drone93"],
    [10,5.63734473065511,"drone33","drone66"],[11,8.027802086605666,"drone4","drone90"],
    [13,6.991065727054782,"drone38","drone74"],[14,3.276512961989133,"drone36","drone47"],
    [15,4.827114879747901,"drone48","drone75"],[15,4.254848167002651,"drone53","drone54"],
    [17,7.7387911774959095,"drone42","drone48"],[28,6.873136110975815,"drone28","drone57"],
    [29,4.833978375910991,"drone38","drone59"],[30,7.567180599286768,"drone50","drone72"],
    [37,8.112952519747083,"drone42","drone73"],[37,7.019043188316686,"drone49","drone65"],
    [39,6.230883876247146,"drone73","drone78"],[41,8.52773253697734,"drone43","drone97"],
    [44,7.208534037026056,"drone42","drone80"],[46,6.963141496923126,"drone29","drone43"]]
const falseCollisionArrayTrue = 
    [[3,7.46839069037852,"drone1","drone2"],[4,7.437343802745525,"drone86","drone100"],
    [9,8.084553172563153,"drone1","drone22"],[14,9.278840758044561,"drone15","drone44"],
    [17,8.4525901942384,"drone28","drone87"],[18,5.680810236072983,"drone54","drone82"],
    [18,7.702813338860884,"drone69","drone85"],[20,8.40813832685074,"drone3","drone54"],
    [20,9.758187445536288,"drone11","drone82"],[24,9.43576878167669,"drone62","drone91"],
    [25,9.630680142129112,"drone27","drone44"],[25,2.808020259502734,"drone71","drone90"],
    [30,8.21582830338754,"drone36","drone76"],[31,5.034257641400567,"drone18","drone30"],
    [38,9.558214958926424,"drone42","drone73"],[42,7.812809993849868,"drone31","drone54"],
    [45,8.792142807525835,"drone40","drone48"]]

        const fileContent = fs.readFileSync("src/test/check_example/check_drones.json", 'utf-8');
        // Парсим JSON
        const jsonData = JSON.parse(fileContent)

    for(const dronName in timeArray){
        // console.log(dronName)
        // console.log(timeArray[dronName].length)
        for(let k = 0;k<timeArray[dronName].length;k++){
            // console.log(k)
            for(let j=0;j<4;j++){
            // console.log(timeArray[dronName][j])
            // console.log(jsonData[dronName][j])
            if(timeArray[dronName][k][j] === jsonData[dronName][k][j] ){

            }else{
                // console.log("scascasc")
                // console.log(timeArray[dronName][k][j])
                // console.log(jsonData[dronName][k][j])
                console.error("\x1b[31m"+'проверка провалилась, ошибка в массиве точек');
                return false
            }
            }
        }
        
    }
// node src/test/test.js
// console.log(falseCollisionArrayTrue[1])
// console.log(falseCollisionArray[1])
    for(let i = 0; i < falseCollisionArrayTrue.length;i++){
        for(let j=0;j<4;j++){
            if(falseCollisionArrayTrue[i][j] === falseCollisionArray[i][j] ){
                // console.log(falseCollisionArrayTrue[i][j])
            }else{
                console.error("\x1b[31m"+'проверка провалилась, ошибка в массиве ложных коллизий');
                return false
            }
        }
    }
    for(let i = 0; i < CollisionArray.length;i++){
        
        for(let j=0;j<4;j++){
            if(CollisionArrayTrue[i][j] === CollisionArray[i][j] ){
            }else{
                console.error("\x1b[31m"+'проверка провалилась, ошибка в массиве коллизий'+i+j);
                return false
            }
        }
    }
    console.log("\x1b[32m"+"тест выполнен успешно")
return true

}
Test()
Test()
Test()