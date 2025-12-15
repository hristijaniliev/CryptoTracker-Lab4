import {defineStore} from 'pinia'
import { ref } from 'vue'
import CoinService from '../service/CoinService'

export const useCoinsStore = defineStore('coin', ()=>{
    
    const coinDataTop50 = ref([])

    const fetchCoins = async () => {
        try {
            const response = await CoinService.getCoins();
            const coins = response.data.data.slice(0, 50);
            coinDataTop50.value = coins;
        } catch (error) {
            console.error("Error fetching coins:", error);

            // TEMPORARY MOCK DATA FOR TESTING
            coinDataTop50.value = [
                {
                    id: "bitcoin",
                    name: "Bitcoin",
                    changePercent24Hr: "2.5",
                    marketCapUsd: "850000000000",
                    volumeUsd24Hr: "32000000000",
                    priceUsd: "41000",
                },
                {
                    id: "ethereum",
                    name: "Ethereum",
                    changePercent24Hr: "-1.2",
                    marketCapUsd: "350000000000",
                    volumeUsd24Hr: "18000000000",
                    priceUsd: "2200",
                },
                {
                    id: "dogecoin",
                    name: "Dogecoin",
                    changePercent24Hr: "10.0",
                    marketCapUsd: "25000000000",
                    volumeUsd24Hr: "5000000000",
                    priceUsd: "0.18",
                },
            ];
        }
    };
    return {coinDataTop50, fetchCoins}
})