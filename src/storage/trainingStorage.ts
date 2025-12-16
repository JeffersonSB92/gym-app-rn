import AsyncStorage from "@react-native-async-storage/async-storage"

const TRAINING_STORAGE_KEY = "@gym:training"

export type TrainingStorage = {
    id: string,
    title: string,
}

async function get(): Promise<TrainingStorage[]> {
    try {
        const storage = await AsyncStorage.getItem(TRAINING_STORAGE_KEY)

        return storage ? JSON.parse(storage) : []
    } catch (err) {
        throw new Error("TRAINING_GET: " + err)
    }
}

async function save(trainings: TrainingStorage[]): Promise<void> {
    try {
        await AsyncStorage.setItem(TRAINING_STORAGE_KEY, JSON.stringify(trainings))
    } catch (err) {
        throw new Error("TRAININGS_SAVE: " + err)
    }
}

async function add(newTraining: TrainingStorage): Promise<TrainingStorage[]> {
    const trainings = await get()
    const updatedTrainings = [...trainings, newTraining]
    await save(updatedTrainings)

    return updatedTrainings
}

async function remove(id: string): Promise<void> {
    const trainings = await get()
    const updatedTrainings = trainings.filter((training) => training.id !== id)
    await save(updatedTrainings)
}

async function clear(): Promise<void> {
    try {
        await AsyncStorage.removeItem(TRAINING_STORAGE_KEY)
    } catch (err) {
        throw new Error("TRAININGS_CLEAR: " + err)
    }
}

async function update(
    id: string,
    updated: { title: string }
): Promise<TrainingStorage[]> {

    const trainings = await get()

    const updatedList = trainings.map(training =>
        training.id === id
            ? { ...training, ...updated }
            : training
    )

    await save(updatedList)
    return updatedList
}

export const trainingsStorage = {
    get,
    add,
    remove,
    clear,
    update
}