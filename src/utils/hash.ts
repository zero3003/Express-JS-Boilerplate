import bcrypt from "bcrypt";

export async function hashPassword(key: string, ) {
    const data = await bcrypt.hash(key, 10);
    
    return data;
}

export async function comparePassword(val: string, hashVal: string) {
    const data = await bcrypt.compare(val, hashVal);
    
    return data;
}