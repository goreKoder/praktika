let distance // минимальная дистанция между дронами для коллизии
let microCollision//    время при котором коллизия настоящая
let microCollisionStep//    шаг для расчета ложных коллизий
let timeStep//  шаг поставленный пользователем

// let privateData = {};
// const saveData = (data) => { privateData = data; };
let timeArray = {}   // обьект с промежуточными точками всех дронов 
let abbitionalData = {}// дополнительный массив, если основной масив уже существует и надо только добавить значение
// setInterval(() => {
//     console.log("Программа всё ещё работает...");
// }, 5000);

export function interpolate (folderPath, timeStepParam, distanceParam, microCollisionParam, microCollisionStepParam){//    route - json маршрут дронов, time - ghjvt; промежутки времени для интерполяции
    console.time("время выполнения функции")

    let d = 1
    for(const dronName in timeArray){
        if(d == 100){
            console.log(dronName)
            d = 1
        }
        d++
    }


    console.log(Object.keys(timeArray).length > 0)
    // console.log(timeArray.drone1)
    // console.log(timeArray)
    let temporaryObject = {} // здесь хранится текущий обьект(первый или дополнительный)
    
    
    abbitionalData = {}
    // if(Object.keys(timeArray).length > 0){
        temporaryObject = abbitionalData
    // }else{
    //     temporaryObject = timeArray
    // }
    

    timeStep = timeStepParam
    distance = distanceParam
    microCollision = microCollisionParam
    microCollisionStep = microCollisionStepParam

    const route = folderPath;

    

    
    // console.log(route)
    for(const dronName in route){// просчёт моршрута каждого дрона
        
        if(!temporaryObject[dronName]){// если дрона в обьекте нет то добавляю
            temporaryObject[dronName]=[]
        }
        

        let remains = 0// остаток от деления (если по завершению нахождения точек от А до В есть остаток меньше шага, то он добавляется к обработке 2 следующих точек)
        for(let i = 0; i < route[dronName].length -1; i++){
            const iteration = Math.floor((route[dronName][i + 1].time - (route[dronName][i].time - remains)) / timeStep)//    количество итераций между 2 временных точек
            
            
            for(let j = 0 ; j <  iteration; j++){

                const t = j / iteration;//    параметр интерполяции

                const x = route[dronName][i].position[0] + t*(route[dronName][i + 1].position[0] - route[dronName][i].position[0])
                const y = route[dronName][i].position[1] + t*(route[dronName][i + 1].position[1] - route[dronName][i].position[1])
                const z = route[dronName][i].altitude + t*(route[dronName][i + 1].altitude - route[dronName][i].altitude)

                // console.log(route[dronName][i])
                temporaryObject[dronName].push({"time": (route[dronName][i].time - remains) + (timeStep* (j)), x , y , z })//  каждая малая точка добавляется в массив
                
            }
            if((route[dronName][i + 1].time - (route[dronName][i].time - remains)) % timeStep){
                remains = (route[dronName][i + 1].time - (route[dronName][i].time - remains)) % timeStep
            }else{
                remains = 0
            }
        }
        const lastEl = route[dronName].length-1
        // console.log(dronName)
        // console.log(route[dronName][0])
        // console.log(lastEl)
        // console.log(route[dronName][lastEl])
        temporaryObject[dronName].push({"time": (route[dronName][lastEl].time), "x": route[dronName][lastEl].position[0] ,"y": route[dronName][lastEl].position[1] ,"z": route[dronName][lastEl].altitude })
        
    }
    // saveData(temporaryObject);
    const copy = JSON.parse(JSON.stringify(temporaryObject))//     копирую, чтобы оригинал не повредился

    return checkingCollisions(copy)
}

    let CollisionArray = []//   список коллизий
    let falseCollisionArray = []//   список микро коллизий
function checkingCollisions(timeArrayParam){
    const copyTimeArrayParam = JSON.parse(JSON.stringify(timeArrayParam))
    const copyTimeArray = JSON.parse(JSON.stringify(timeArray))

    let i = 0//     количество дронов в массиве
    let indicator = true//  меняется огда дроны закончились
    while(indicator){// пересчёт по временным точкам
        let j = 1//     спускаюсь от этого дрона к нижним в поисках коллизии на одной временной точке
        let k = 0//     текущий дрон
        let valueCompared = []// с этим дроном мы сравниваем другие для выявления коллизии
        for(j; j != k; j++){
            k = 0
            
            
            for(const dronName in timeArrayParam){
                k++
                
                if(k < j){
                    continue
                    
                }else if(k==j){
                    
                    valueCompared = [dronName, timeArrayParam[dronName][0].time , timeArrayParam[dronName][0].x, timeArrayParam[dronName][0].y, timeArrayParam[dronName][0].z]
                    // console.log(valueCompared)
                    continue
                }
                // console.log(valueCompared)
                const dx = valueCompared[2] - timeArrayParam[dronName][0].x;
                const dy = valueCompared[3] - timeArrayParam[dronName][0].y;
                const dz = valueCompared[4] - timeArrayParam[dronName][0].z;
                const distanceDrons = Math.sqrt(dx*dx + dy*dy + dz*dz)// расстояние между 2 дронами во временной точке 
                
                if(distanceDrons <= distance && timeArrayParam[dronName][1] && timeArrayParam[valueCompared[0]][1]){//    проверяю что следующие эл. существуют и наличие коллизии
                    // console.log(distanceDrons)
                    if(!falseCollision(timeArrayParam[dronName][0], valueCompared, timeArrayParam[dronName][1], timeArrayParam[valueCompared[0]][1])){
                        CollisionArray.push([timeArrayParam[dronName][0].time, distanceDrons, valueCompared[0], dronName])
                    }else{
                        // console.log("hi")
                        falseCollisionArray.push([timeArrayParam[dronName][0].time, distanceDrons, valueCompared[0], dronName])
                    }
                }
            }
        }
        i = 0
        for(const dronName in timeArrayParam){
            
            timeArrayParam[dronName].splice(0, 1)//  удаляю координаты на проверенной временной точке
            
            

            if(!timeArrayParam[dronName].length){   
                delete timeArrayParam[dronName]//   удаляю дрон когда закончились временные точки
            }else{
                i++
            }
        }
        if(i < 2){
            indicator = false   //  проверяю есть ли дроны
        }
    }




    i = 0
    indicator = true
    if(Object.keys(timeArray).length > 0){
        while(indicator){// пересчёт по временным точкам
        
            
            for(const dronNameArray in copyTimeArray){
                let valueCompared = [dronNameArray, copyTimeArray[dronNameArray][0].time , copyTimeArray[dronNameArray][0].x, copyTimeArray[dronNameArray][0].y, copyTimeArray[dronNameArray][0].z]// с этим дроном мы сравниваем другие для выявления коллизии
                for(const dronName in copyTimeArrayParam){
                    const dx = valueCompared[2] - copyTimeArrayParam[dronName][0].x;
                    const dy = valueCompared[3] - copyTimeArrayParam[dronName][0].y;
                    const dz = valueCompared[4] - copyTimeArrayParam[dronName][0].z;
                    const distanceDrons = Math.sqrt(dx*dx + dy*dy + dz*dz)// расстояние между 2 дронами во временной точке 
                    
                    if(distanceDrons <= distance && copyTimeArrayParam[dronName][1] !== undefined && copyTimeArray[valueCompared[0]][1] !== undefined){//    проверяю что следующие эл. существуют и наличие коллизии
                        
                        if(!falseCollision(copyTimeArrayParam[dronName][0], valueCompared, copyTimeArrayParam[dronName][1], copyTimeArray[valueCompared[0]][1])){
                            
                            CollisionArray.push([copyTimeArrayParam[dronName][0].time, distanceDrons, valueCompared[0], dronName])
                        }else{
                            falseCollisionArray.push([copyTimeArrayParam[dronName][0].time, distanceDrons, valueCompared[0], dronName])
                        }
                    }
                }
            }
        i = 0
        for(const dronName in copyTimeArrayParam){
            // console.log("lk")
            copyTimeArrayParam[dronName].splice(0, 1)//  удаляю координаты на проверенной временной точке
            
            if(!copyTimeArrayParam[dronName].length){   
                delete copyTimeArrayParam[dronName]//   удаляю дрон когда закончились временные точки
            }else{
                i++
            }
        }
        let l = 0
        for(const dronName in copyTimeArray){
            // console.log("lk")
            copyTimeArray[dronName].splice(0, 1)//  удаляю координаты на проверенной временной точке
            
            

            if(!copyTimeArray[dronName].length){   
                delete copyTimeArray[dronName]//   удаляю дрон когда закончились временные точки
            }else{
                i++
            }
        }
        if(i < 2|| l <1){
            indicator = false   //  проверяю есть ли дроны
        }
        
    }
    }
    


    Object.assign(timeArray, abbitionalData)
    
    console.timeEnd("время выполнения функции")
    return {timeArray, CollisionArray,falseCollisionArray}
}
function falseCollision(beforeCollision1, beforeCollision2, afterCollision1, afterCollision2){
    // console.log(beforeCollision1.time, beforeCollision2[1], afterCollision1.time, afterCollision2.time)
    // console.log(beforeCollision1.x, beforeCollision2[1])

    let j = 0//     отсчет времени коллизии
    // console.log(afterCollision1+beforeCollision1)
    const iteration = Math.floor((afterCollision1.time - beforeCollision1.time) / microCollisionStep)
    for(let i = 0; i < iteration; i++){
        const t = i / iteration;//    параметр интерполяции

        const x1 = beforeCollision1.x + t*(afterCollision1.x - beforeCollision1.x)
        const y1 = beforeCollision1.y + t*(afterCollision1.y - beforeCollision1.y)
        const z1 = beforeCollision1.z + t*(afterCollision1.z - beforeCollision1.z)

        const x2 = beforeCollision2[2] + t*(afterCollision2.x - beforeCollision2[2])
        const y2 = beforeCollision2[3] + t*(afterCollision2.y - beforeCollision2[3])
        const z2 = beforeCollision2[4] + t*(afterCollision2.z - beforeCollision2[4])

        const dx = x1 - x2;
        const dy = y1 - y2;
        const dz = z1 - z2;
        const distanceDrons = Math.sqrt(dx*dx + dy*dy + dz*dz)// расстояние между 2 дронами во временной точке 

        // console.log(distanceDrons)

        if(distanceDrons <= distance){
            // console.log(j)
            j+=microCollisionStep
        }else{
            // 
            j = 0
        }
        // console.log(2)
        if(j >= microCollision){
            // console.log("djn jyj")
            return false//   обычная коллизия
        }

    }
    // console.log("hi")
    return true//  это микроколлизия
}