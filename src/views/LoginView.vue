<template>
    <div class="flex items-center justify-center h-screen bg-black">
        <div class="bg-white h-[65%] w-[90%] max-w-[1100px] rounded-2xl flex overflow-hidden">
            <div class="m-2 w-[40%] shrink-0 rounded-xl overflow-hidden">
                <div class="w-full h-full overflow-hidden rounded-xl">
                    <img class="object-cover w-full h-full transition-all duration-300 cursor-pointer hover:scale-105 hover:blur-sm"
                        src="../../public/assets/W-01/login3.jpg" alt="" />
                </div>
            </div>
            <div class="flex min-w-0 flex-1 flex-col items-center justify-center gap-10 px-8">
                <h1 class="text-4xl font-bold text-center">Đăng nhập vào Uni Stream</h1>
                <div class="flex w-full max-w-[450px] flex-col gap-3">
                    <button
                        @click="loginWithGoogle"
                        class="flex w-full gap-4 border border-gray-300 p-5 rounded-2xl hover:border-gray-800 duration-200 transition-all">
                        <img class="w-8" src="/public/assets/W-01/google.png" alt="google icon">
                        <p class="text-xl">Tiếp tục với Google</p>
                    </button>
                    <div class="flex items-center justify-center gap-4">
                        <hr class="w-48 text-gray-800">
                        <span class="text-gray-500">hoặc</span>
                        <hr class="w-48 text-gray-800">
                    </div>
                    <button
                        class="flex w-full gap-4 border border-gray-300 p-5 rounded-2xl hover:border-gray-800 duration-200 transition-all">
                        <img class="w-8" src="/public/assets/W-01/facebook.png" alt="facebook icon">
                        <p class="text-xl">Tiếp tục với Facebook</p>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    //import Vue from 'vue'
    import axios from 'axios'
    import { requestPermission } from "@/firebase";
    // import component1 from 'component1'
    // import component2 from 'component2'
    import { googleTokenLogin } from "vue3-google-login";

    export default {
        /***********************************************************************************************************
         ******************************* Pass data to child component **********************************************
         **********************************************************************************************************/
        // props: [variable1, variable2],
        // components: {component1, component2},
        data() {
            /***********************************************************************************************************
             ******************************* Initialize global variables ***********************************************
             **********************************************************************************************************/
            return {
                msg: 'Hello world!'
            }
        },
        created() {
            /***********************************************************************************************************
             *********************** Initialize data when this component is used. **************************************
             **********************************************************************************************************/
            console.log('Init created component and call to function get data from api server.');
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

            /**
             * Method login with Google.
             */
            async loginWithGoogle() {
                const googleUser = await googleTokenLogin();
                // Call to API login.
                this.callAPILogin(googleUser.access_token);
            },

            /**
             * Function call to api login and get access_token.
             * Save token from server to local storage.
             * Encode token before save to local storage.
             * Encode: append a random 6 string after token.
             * 
             * @param access_token 
             */
            async callAPILogin(access_token) {
                try {
                    const callAPI = await axios.post('/api/login', {
                        'access_token': access_token
                    }).then(function (responseToken) {
                        // console.log(response.data);
                        // Save access_token in to local storage.
                        localStorage.setItem("access_token", responseToken.data.data.accessToken);

                        // TODO get Device token in Firebase and call API save token to DB.
                        // Request notification permission when the app starts.
                        requestPermission().then(token => {
                            console.log("FCM Token:" + token);
                            //Using axios call to server add token to DB 
                            // http://localhost/UniStreamAPI/public
                            axios.get('/api/setDeviceToken', {
                                // Pass param to header
                                headers: {
                                    "Content-type" : "application/json",
                                    "Authorization": "Bearer " + responseToken.data.data.accessToken
                                },
                                params: {
                                    fcmToken: token,
                                }
                            }).then(function () {
                                window.location.href = "/index";
                            });
                        }).catch(err => {
                            console.error("Get token ereors: :", err);
                        });
                        //

                        // Redirect to home page.
                        // window.location.href = '/index';
                    });
                    return;
                } catch (error) {
                    console.log(error);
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
