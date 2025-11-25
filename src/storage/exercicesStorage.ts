import AsyncStorage from "@react-native-async-storage/async-storage"

const EXERCICES_STORAGE_KEY = "@gym:exercices"

export type ExerciceStorage = {
    id: string,
    title: string,
    reps: string,
    kilo: string
}

async function get(): Promise<ExerciceStorage[]> {
    try {
        const storage = await AsyncStorage.getItem(EXERCICES_STORAGE_KEY)

        return storage ? JSON.parse(storage) : []
    } catch (err) {
        throw new Error("EXERCICES_GET: " + err)
    }
}

async function save(exercices: ExerciceStorage[]): Promise<void> {
    try {
        await AsyncStorage.setItem(EXERCICES_STORAGE_KEY, JSON.stringify(exercices))
    } catch (err) {
        throw new Error("EXERCICES_SAVE: " + err)
    }
}

async function add(newExercice: ExerciceStorage): Promise<ExerciceStorage[]> {
    const exercices = await get()
    const updatedExercices = [...exercices, newExercice]
    await save(updatedExercices)

    return updatedExercices
}

async function remove(id: string): Promise<void> {
    const exercices = await get()
    const updatedExercices = exercices.filter((exercice) => exercice.id !== id)
    await save(updatedExercices)
}

async function clear(): Promise<void> {
    try {
        await AsyncStorage.removeItem(EXERCICES_STORAGE_KEY)
    } catch (err) {
        throw new Error("EXERCICES_CLEAR: " + err)
    }
}

async function update(
    id: string,
    updated: { title: string; reps: string; kilo: string }
): Promise<ExerciceStorage[]> {

    const exercices = await get()

    const updatedList = exercices.map(exercice =>
        exercice.id === id
            ? { ...exercice, ...updated }
            : exercice
    )

    await save(updatedList)
    return updatedList
}

export const exercicesStorage = {
    get,
    add,
    remove,
    clear,
    update
}