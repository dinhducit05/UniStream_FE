<template>
    <!-- Header -->
    <HeaderComponent/>
    <!-- Start content -->
    <section class="pt-24 pb-10 bg-black">
        <div class="container flex flex-col gap-8 mx-auto">
            <!-- Start phiên live của tôi -->
            <div class="flex flex-col gap-2">
                <h1 class="text-xl font-medium text-white">Phiên live của tôi</h1>
                <div v-if="myLive" v-on:click="goToDetail(myLive.id)" class="w-full bg-[#262626] flex flex-col items-center p-6">
                    <div class="flex flex-col gap-4 cursor-pointer group">
                        <div class="relative overflow-hidden rounded-xl">
                            <img :src="myLive._thumbnail" :alt="myLive.title"
                                class="h-[500px] aspect-video object-cover group-hover:blur-sm transition-all duration-300 group-hover:brightness-75 group-hover:scale-105">
                            <div
                                class="absolute inset-0 flex items-center justify-center text-6xl text-white transition-all duration-300 opacity-0 group-hover:opacity-100">
                                <button class="hover:text-[#121212] transition-all duration-200">
                                    <i class="fa-solid fa-play"></i>
                                </button>
                            </div>
                        </div>
                        <div
                            class="flex items-center justify-between transition-all duration-300 w-96 group-hover:opacity-75">
                            <div class="flex items-center gap-2">
                                <img :src="myLive.avatar" :alt="myLive.name" class="h-12 rounded-full">
                                <div class="text-white">
                                    <h1 class="text-lg font-medium">{{ myLive.name }}</h1>
                                    <p class="text-[#d1d5db] live-title">{{ myLive.title }}</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-4 text-white">
                                <p>{{ myLive.time_start }}</p>
                                <p class="px-3 py-1 uppercase bg-red-500 animate-bounce">Live</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-else class="w-full bg-[#262626] p-8 text-center text-gray-300">
                    Bạn chưa đăng ký phiên live nào. Hãy tạo phiên live từ menu tài khoản.
                </div>
            </div>
            <!-- End phiên live của tôi -->

            <!-- Start phiên live khác -->
            <div class="flex flex-col gap-2">
                <h1 class="text-xl font-medium text-white">Phiên live khác</h1>
                <ul class="grid grid-cols-4 gap-6">

                    <li v-for="live in listLive" :key="live.id" v-on:click="goToDetail(live.id)"
                        class="flex flex-col gap-2 transition-all duration-200 cursor-pointer hover:brightness-75">
                        <img :src="live._thumbnail" :alt="live.title"
                            class="object-cover w-full aspect-video">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-2">
                                <img :src="live.avatar" :alt="live.name" class="rounded-full h-9">
                                <div class="text-white">
                                    <h1 class="text-base font-medium">{{ live.name }}</h1>
                                    <p class="text-[#d1d5db] live-title text-sm">{{ live.title }}</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-3 text-white">
                                <p class="text-base">{{ live.time_start }}</p>
                                <p class="px-2 uppercase bg-red-500">Live</p>
                            </div>
                        </div>
                    </li>
                </ul>
                <p v-if="!listLive.length" class="py-8 text-center text-gray-400">Chưa có phiên live nào để khám phá.</p>
            </div>
            <!-- End phiên live khác -->
        </div>
    </section>
    <!-- End content -->
</template>

<script>
    //import Vue from 'vue'
    import axios from 'axios'
    import HeaderComponent from '../components/HeaderComponent.vue'
    // import component2 from 'component2'

    export default {
        /***********************************************************************************************************
         ******************************* Pass data to child component **********************************************
         **********************************************************************************************************/
        // props: [variable1, variable2],
        components: {HeaderComponent},
        data() {
            /***********************************************************************************************************
             ******************************* Initialize global variables ***********************************************
             **********************************************************************************************************/
            return {
                msg: 'Hello world!',
                myLive: null,
                listLive: []
            }
        },
        created() {
            /***********************************************************************************************************
             *********************** Initialize data when this component is used. **************************************
             **********************************************************************************************************/
            console.log('Init created component and call to function get data from api server.');
            this.getLive();
            this.getLiveCode();
        },
        mounted() {
            /***********************************************************************************************************
             ******************** Once created, the interface is displayed and calls mounted. **************************
             **********************************************************************************************************/
        },
        watch: {
            /***********************************************************************************************************
             ********************************* Methods change value for a variable *************************************
             **********************************************************************************************************/
            msg() {
                console.log("When the value of the msg variable changes, this method will be executed.");
            }
        },
        computed: {
            appendMsg() {
                return msg + "Process the value and assign the value to the corresponding variable the var has changed.";
            }
        },
        methods: {
            /***********************************************************************************************************
             ******************************* Default functions that handle local data **********************************
             **********************************************************************************************************/

            /**
             * Example default function not using param
             */
            defaultFunction() {
                this.msg = "Replace message here!";
            },

            /** Goto detail page */
            goToDetail(id) {
                window.location.href = 'detail?id=' + btoa(id);
            },

            /**
             * Example default function using param 
             *
             * @param int pageNum number of page
             * @return boolean
             */
            defaultFunctionUsingParam(pageNum) {
                console.log(pageNum);
                return false;
            },

            /***********************************************************************************************************
             ******* Async and await functions for manipulating server-side data through internal API protocols ********
             **********************************************************************************************************/

            /**
             * Call API sample
             */
            async callAPI() {
                try {
                    const callAPI = await axios.get('/apiendpoint', {
                        /************ Attach param for request here ***************/
                    });
                    console.log(callAPI.data);
                } catch (err) {
                    console.log(err);
                }
            },

            async getLive() {
                try {
                    const token = localStorage.getItem('access_token');
                    const callAPI = await axios.get('/api/index', {
                        /************ Attach param for request here ***************/
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Accept': 'application/json'
                        }
                    });
                    this.myLive = callAPI.data.data.my_live;
                    this.listLive = callAPI.data.data.list_live;
                    console.log(callAPI.data);
                } catch (err) {
                    console.log(err);
                }
            },

            // Method get code from URI.
            getLiveCode() {
                const liveCode = new URLSearchParams(location.search).get("code") ?? null;
                if (liveCode != null) {
                    // Call to server save Google token live.
                    this.saveToken(liveCode);
                }
            },

            /** Call to server render token and save to DB. */
            async saveToken(code) {
                try {
                    const token = localStorage.getItem('access_token');
                    const callAPI = await axios.get('/api/render-token', {
                        /************ Attach param for request here ***************/
                        headers: {
                            'Authorization' : `Bearer ${token}`
                        },
                        params: {
                            'code': code
                        }
                    });
                    if (callAPI.data.code == 200) {
                        alert("Create new token success!");
                        window.location.href = '/index';
                    }
                } catch (err) {
                    console.log(err);
                }
            }
        },
    }
</script>

<style scoped>
/**
* Custom local style css
*/
</style>
