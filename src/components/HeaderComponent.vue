<template>
    <!-- Start header -->
    <header
        class="z-50 fixed h-16 top-0 left-0 right-0 flex items-center p-4 bg-[#121212] scrollbar-thumb-[#3e3e3e] scrollbar-track-transparent">
        <div class="container relative flex items-center justify-between mx-auto">
            <div class="text-3xl font-bold text-white">Uni Stream</div>
            <div>
                <!-- Start đã loggin -->
                <div class="flex items-center gap-5">
                    <h1 class="text-xl text-white">Xin chào {{this.name}}</h1>
                    <div>
                        <input type="checkbox" id="notification" class="hidden peer/noti">
                        <label for="notification" class="text-2xl text-white cursor-pointer hover:opacity-75">
                            <i class="fa-solid fa-bell"></i>
                        </label>
                        <div
                            class="z-10 absolute rounded-xl outline outline-2 outline-[#383838] top-16 right-16 text-white bg-[#121212] hidden peer-checked/noti:block pl-4 pr-2 py-2 w-[400px]">
                            <div class="flex justify-end">
                                <label for="notification"
                                    class="p-2 text-xl text-white cursor-pointer hover:opacity-75">
                                    <i class="fa-solid fa-xmark"></i>
                                </label>
                            </div>
                            <ul
                                class="py-2 pr-2 mr-2 max-h-[500px] overflow-y-scroll flex flex-col gap-2 rounded-xl scrollbar">
                               <li
                                    v-for="notify in notifications"
                                    :key="notify.id"
                                    class="flex gap-4 hover:bg-[#3e3e3e] duration-200 transition-all cursor-pointer rounded-xl py-4 px-3 notification-item"
                                >
                                    <img class="w-12 h-12 rounded-full object-cover shrink-0 avatar" :src="notify.avatar" :alt="notify.title">

                                    <div class="min-w-0 flex-1 notification-content">
                                        <p class="font-medium notification-title" :title="notify.title">
                                            {{ notify.title }}
                                        </p>

                                        <p class="text-sm text-gray-300">
                                            {{ notify.time_ago }}
                                        </p>
                                    </div>
                                </li>
                                
                            </ul>
                            <!-- <svg class="w-full my-2 animate-spin" width="30" height="30" viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg">
                                <path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z"
                                    fill="white" opacity=".25" />
                                <path fill="white"
                                    d="M10.14,1.16a11,11,0,0,0-9,8.92A1.59,1.59,0,0,0,2.46,12,1.52,1.52,0,0,0,4.11,10.7a8,8,0,0,1,6.66-6.61A1.42,1.42,0,0,0,12,2.69h0A1.57,1.57,0,0,0,10.14,1.16Z"
                                    class="spinner_ajPY" />
                            </svg> -->
                        </div>
                    </div>
                    <div>
                        <label for="menu">
                            <img class="w-10 rounded-full cursor-pointer hover:opacity-75"
                                :src="this.avatar" alt="avatar">
                        </label>
                        <input type="checkbox" id="menu" class="hidden peer/menu">
                        <div
                            class="z-10 absolute rounded-xl outline outline-2 outline-[#383838] top-16 right-0 text-white bg-[#121212] hidden peer-checked/menu:block px-4 py-2">
                            <div class="flex justify-end">
                                <label for="menu" class="p-2 text-xl text-white cursor-pointer hover:opacity-75">
                                    <i class="fa-solid fa-xmark"></i>
                                </label>
                            </div>
                            <ul class="flex flex-col gap-4 py-2 ml-2 mr-8 text-lg">
                                <li>
                                    <input type="checkbox" id="modal_live" class="hidden peer/modal_live">
                                    <label class="cursor-pointer hover:opacity-75" for="modal_live">Đăng ký phiên
                                        live</label>
                                    <!-- Start modal đăng kí phiên live -->
                                    <div
                                        class="fixed inset-0 z-20 items-center justify-center hidden mx-auto text-white bg-black/30 backdrop-blur-sm peer-checked/modal_live:flex">
                                        <div
                                            class="bg-[#121212] w-[800px]  rounded-xl outline outline-2 outline-[#383838] overflow-hidden">
                                            <div class="flex justify-end bg-black">
                                                <label for="modal_live"
                                                    class="p-4 text-xl text-white cursor-pointer hover:opacity-75">
                                                    <i class="fa-solid fa-xmark"></i>
                                                </label>
                                            </div>
                                            <h1 class="px-5 py-4 text-2xl font-bold">Đăng ký phiên live</h1>
                                            <div class="grid grid-cols-2 gap-5 px-5 py-3">
                                                <div class="flex flex-col gap-4">
                                                    <div
                                                        class="flex items-center justify-center w-full overflow-hidden bg-black rounded-xl aspect-video">
                                                        <img src="/public/assets/W-01/login2.jpg" alt="thumbnail">
                                                    </div>
                                                    <label for="live_thumbnail"
                                                        class="text-white bg-[#222222] py-2 px-5 font-semibold rounded-xl hover:opacity-75 w-32 text-center cursor-pointer transition-all duration-200 text-lg">Chọn
                                                        ảnh</label>
                                                    <input type="file" @change="handleThumbnail" id="live_thumbnail" class="hidden">
                                                    <!-- v-on:change="handleThumbnail()" -->
                                                </div>
                                                <div class="flex flex-col gap-4">
                                                    <div class="flex flex-col gap-2">
                                                        <label for="modal_live_title"
                                                            class="text-xl font-medium text-white cursor-pointer">Tiêu
                                                            đề</label>
                                                        <input
                                                            v-model="live_title"
                                                            class="px-5 py-4 bg-[#222222] rounded-xl transition-all duration-200 outline outline-2 outline-transparent focus:outline-white"
                                                            type="text" id="modal_live_title"
                                                            placeholder="Điền tiêu đề...">
                                                    </div>
                                                    <div class="flex flex-col gap-2">
                                                        <label for="modal_live_date"
                                                            class="text-lg font-medium text-white cursor-pointer">Chọn
                                                            thời
                                                            gian</label>
                                                        <input
                                                            v-model="live_start_time"
                                                            class="px-5 py-4 bg-[#222222] rounded-xl transition-all duration-200 outline outline-2 outline-transparent focus:outline-transparent"
                                                            type="datetime-local" id="modal_live_date">
                                                    </div>
                                                    <div class="flex justify-end w-full gap-4">
                                                        <label for="modal_live"
                                                            class="px-5 py-2 text-lg font-semibold text-center text-white transition-all duration-200 bg-red-500 cursor-pointer rounded-xl hover:opacity-75 min-w-24">Hủy</label>
                                                        <label for="modal_live"
                                                            v-on:click="registerLive()"
                                                            class="text-white bg-[#222222] py-2 px-5 font-semibold rounded-xl hover:opacity-75 min-w-24 text-center cursor-pointer transition-all duration-200 text-lg">Xác
                                                            nhận</label>
                                                    </div>
                                                </div>
                                            </div>
                                            <h1 v-if="!google_token"
                                                class="w-full px-5 py-4 text-xl font-medium text-center text-red-500">
                                                Click vào <span v-on:click="callAuthGoogleLive()" class="txt-bold">đây</span> để cập nhật token</h1>
                                        </div>
                                    </div>
                                    <!-- End modal đăng kí phiên live -->
                                </li>
                                <li>
                                    <input type="checkbox" id="modal_info" class="hidden peer/modal_info">
                                    <label class="cursor-pointer hover:opacity-75" for="modal_info">Cập nhật thông
                                        tin</label>
                                    <!-- Start modal cập nhật thông tin -->
                                    <div
                                        class="fixed inset-0 z-20 items-center justify-center hidden mx-auto text-white bg-black/30 backdrop-blur-sm peer-checked/modal_info:flex">
                                        <div
                                            class="bg-[#121212] w-[600px]  rounded-xl outline outline-2 outline-[#383838] text-white overflow-hidden">
                                            <div class="flex justify-end bg-black">
                                                <label for="modal_info"
                                                    class="p-4 text-xl text-white cursor-pointer hover:opacity-75">
                                                    <i class="fa-solid fa-xmark"></i>
                                                </label>
                                            </div>
                                            <div class="flex flex-col gap-6 px-6 py-5">
                                                <h1 class="w-full text-2xl font-bold text-center text-white">Cập nhật
                                                    thông tin</h1>
                                                <div class="flex flex-col gap-3">
                                                    <label for="modal_info_google_client_id"
                                                        class="text-lg font-medium text-white cursor-pointer">Nhập
                                                        GOOGLE_CLIENT_ID</label>
                                                    <textarea id="modal_info_google_client_id"
                                                        class="px-5 py-4 bg-[#222222] rounded-xl transition-all duration-200 outline outline-2 outline-transparent focus:outline-white min-h-24 max-h-24 scrollbar-none resize-none"
                                                        placeholder="Điền thông tin..." v-model="google_client_id"></textarea>
                                                </div>
                                                <div class="flex flex-col gap-3">
                                                    <label for="modal_info_google_client_secret"
                                                        class="text-lg font-medium text-white cursor-pointer">Nhập
                                                        GOOGLE_CLIENT_SECRET</label>
                                                    <textarea id="modal_info_google_client_secret"
                                                        class="px-5 py-4 bg-[#222222] rounded-xl transition-all duration-200 outline outline-2 outline-transparent focus:outline-white min-h-24 max-h-24 scrollbar-none resize-none"
                                                        placeholder="Điền thông tin..." v-model="google_secret_key"></textarea>
                                                </div>
                                                <div class="flex justify-end w-full gap-4">
                                                    <label for="modal_info"
                                                        class="px-5 py-2 text-lg font-semibold text-center text-white transition-all duration-200 bg-red-500 cursor-pointer rounded-xl hover:opacity-75 min-w-24">Hủy</label>
                                                    <label v-on:click="saveKey()" for="modal_info"
                                                        class="text-white bg-[#222222] py-2 px-5 font-semibold rounded-xl hover:opacity-75 min-w-24 text-center cursor-pointer transition-all duration-200 text-lg">Xác
                                                        nhận</label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- End modal cập nhật thông tin -->
                                </li>
                                <li>
                                    <button v-on:click="logout()">Đăng xuất</button>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <!-- End đã loggin -->

                <!-- Start chưa loggin -->
                <!-- <button
                    class="text-white bg-[#222222] py-2 px-5 font-semibold rounded-xl hover:opacity-75 transition-all duration-200">Đăng
                    nhập</button> -->
                <!-- End chưa loggin -->
            </div>
        </div>
    </header>
    <!-- End header -->
</template>

<script>
    //import Vue from 'vue'
    import axios from 'axios'
    // import component1 from 'component1'
    // import component2 from 'component2'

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
                msg: 'Hello world!',
                access_token: localStorage.getItem('access_token'),
                name: '',
                avatar: '',
                notifications: [],
                google_client_id: '',
                google_secret_key: '',
                live_thumbnail: '',
                live_title: '',
                live_start_time: '',
                google_token: null
            }
        },
        created() {
            /***********************************************************************************************************
             *********************** Initialize data when this component is used. **************************************
             **********************************************************************************************************/
            console.log('Init created component and call to function get data from api server.');
            this.checkAccessToken();
            this.myInfo();
            this.getNotification();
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

            /**
             * Function check token for user logined
             */
            checkAccessToken() {
                let access_token = localStorage.getItem('access_token');
                if (!access_token) {
                    window.location.href = '/login';
                }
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

            async logout() {
                try {
                    const token = localStorage.getItem('access_token');
                    await axios.post('/api/logout', {}, {
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Accept': 'application/json'
                        }
                    });
                } catch (err) {
                    console.error('Logout error:', err);
                } finally {
                    // Luôn xóa token ở client và chuyển trang dù backend có trả về lỗi hay không
                    localStorage.removeItem('access_token');
                    window.location.href = '/login';
                }
            },

            /**
             * Function get my info.
             */
            async myInfo() {
                try {
                    const token = localStorage.getItem('access_token');
                    const _myInfor = await axios.get('/api/my-info', {
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Accept': 'application/json'
                        }
                    });
                    // console.log(_myInfor);
                    this.name = _myInfor.data.data.name;
                    this.avatar = _myInfor.data.data.avatar;
                    this.google_token = _myInfor.data.data.google_token;
                } catch (err) {
                    localStorage.removeItem('access_token');
                    window.location.href = '/login';
                    console.log('Logout error:', err);
                }
            },

            /**
             * Function get my notification.
             */
            async getNotification() {
                try {
                    const notify = await axios.get('/api/notifications', {
                        headers: {
                            'Authorization': 'Bearer ' + localStorage.getItem('access_token'),
                            'Accept': 'application/json'
                        }
                    });
                    this.notifications = notify.data.data;
                } catch (err) {
                    console.log('Logout error:', err);
                }
            },

            /** Function send key to server. */
            async saveKey() {
                try {
                    const token = localStorage.getItem('access_token');
                    let googleKey = new FormData();
                    googleKey.append('google_client_id', this.google_client_id);
                    googleKey.append('google_client_secret', this.google_secret_key);
                    await axios.post('/api/save-key', googleKey, {
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Accept': 'application/json'
                        }
                    });
                } catch (err) {
                    console.error('Send key error:', err);
                }
            },

            // Select image register live.
            handleThumbnail(event) {
                this.live_thumbnail = event.target.files[0];
            },

            async registerLive() {
                try {
                    const token = localStorage.getItem('access_token');
                    let live = new FormData();
                    live.append('thumbnail', this.live_thumbnail);
                    live.append('title', this.live_title);
                    live.append('start_time', this.live_start_time);
                    await axios.post('/api/register-live', live, {
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Accept': 'application/json'
                        }
                    });
                } catch (err) {
                    console.error('Register live error:', err);
                }
            },

            async callAuthGoogleLive() {
                try {
                    const token = localStorage.getItem('access_token');
                    const callAPI = await axios.get('/api/google-live-auth-url', {
                        /************ Attach param for request here ***************/
                        headers: {
                            'Authorization' : `Bearer ${token}` 
                        },
                    });
                    if (callAPI.data.code == 200) {
                        window.location.href = callAPI.data.data;
                    } else {
                        alert("System error!");
                    }
                } catch (err) {
                    console.log(err);
                }
            },
        },
    }
</script>

<style scoped>
/**
* Custom local style css
*/
</style>
