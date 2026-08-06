export function getGoldPrice(){
    const todaysPrice = 4260
    const value =  Math.min(Math.max(Math.random()*100, 0),100)
    const currentPrice = todaysPrice + value
    return currentPrice

}