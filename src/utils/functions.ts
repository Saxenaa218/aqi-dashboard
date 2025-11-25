export const getAQIColorClass = (aqi: number) => {
    if (0<=aqi && aqi<=50) return "text-green-600";
    else if (50<aqi && aqi<=100) return "text-green-400";
    else if (100<aqi && aqi<=200) return "text-yellow-500";
    else if (200<aqi && aqi<=300) return "text-orange-500";
    else if (300<aqi && aqi<=400) return "text-red-500";
    else if (400<aqi && aqi<=500) return "text-red-700";
    else return "text-gray-500";
}

export const getTimeForChart = (timeStamp: number) => {
    const time = new Date(timeStamp);
    const hours = time.getHours();
    const minutes = time.getMinutes();
    return `${hours}:${minutes < 10 ? '0' + minutes : minutes}:${time.getSeconds()} ${hours >= 12 ? 'pm' : 'am'}`
}