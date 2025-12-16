import AsyncStorage from "@react-native-async-storage/async-storage"

export type ExerciceStorage = {
    id: string,
    title: string,
    reps: string,
    kilo: string
}

const getKey = (workoutId: string) => `@gym:exercices:${workoutId}`

async function get(workoutId: string): Promise<ExerciceStorage[]> {
    try {
        const storage = await AsyncStorage.getItem(getKey(workoutId))
        return storage ? JSON.parse(storage) : []
    } catch (err) {
        throw new Error("EXERCICES_GET: " + err)
    }
}

async function save(workoutId: string, exercices: ExerciceStorage[]): Promise<void> {
    try {
        await AsyncStorage.setItem(getKey(workoutId), JSON.stringify(exercices))
    } catch (err) {
        throw new Error("EXERCICES_SAVE: " + err)
    }
}

async function add(workoutId:string ,newExercice: ExerciceStorage): Promise<ExerciceStorage[]> {
    const exercices = await get(workoutId)
    const updatedExercices = [...exercices, newExercice]
    await save(workoutId, updatedExercices)

    return updatedExercices
}

async function remove(workoutId:string, id: string): Promise<void> {
    const exercices = await get(workoutId)
    const updatedExercices = exercices.filter((exercice) => exercice.id !== id)
    await save(workoutId, updatedExercices)
}

async function clear(workoutId: string): Promise<void> {
    try {
        await AsyncStorage.removeItem(getKey(workoutId))
    } catch (err) {
        throw new Error("EXERCICES_CLEAR: " + err)
    }
}

async function update(
    workoutId: string,
    id: string,
    updated: { title: string; reps: string; kilo: string }
): Promise<ExerciceStorage[]> {

    const exercices = await get(workoutId)

    const updatedList = exercices.map(exercice =>
        exercice.id === id
            ? { ...exercice, ...updated }
            : exercice
    )

    await save(workoutId, updatedList)
    return updatedList
}

export const exercicesStorage = {
    get,
    add,
    remove,
    clear,
    update
}