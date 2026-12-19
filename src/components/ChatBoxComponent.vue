<template>
    <!-- Start live chatroom -->
    <div id="live-chat-room" class="w-[20%] bg-[#272727] mt-16">
        <p class="p-5 text-xl font-medium text-center text-white">
            <i class="fa-brands fa-rocketchat"></i> Trò chuyện
        </p>
        <div id="list-comment"
            class="flex flex-col h-[80%] overflow-y-scroll scrollbar-thumb-[#3e3e3e] scrollbar-track-transparent scrollbar">
            <ul class="flex flex-col gap-3">
                <li v-for="comment in comments"
                    class="flex flex-col mx-4">
                    <div class="flex flex-row content-center gap-2">
                        <img :src="comment.avatar" class="rounded-full size-6" :alt="comment.name">
                        <p class="text-base font-medium text-gray-200">{{ comment.name}}</p>
                    </div>
                    <p class="ml-8 text-base text-white">{{ comment.comment }}</p>
                </li>
            </ul>
        </div>
        <!-- Khoa mom neu toxic >= 3 -->
        <div v-if="check_toxic_comment <= 3" class="flex flex-col h-[10%] px-5 py-2 gap-2 border-t-2 border-t-gray-500 border-opacity-50">
            <div class="flex flex-row items-center gap-3">
                <input id="comment-box" type="text"
                    v-model="comment"
                    class="px-3 py-3 w-full pl-4 bg-[#444444] rounded-xl transition-all  outline outline-2 outline-transparent focus:outline-white scrollbar-none text-white placeholder:text-gray-400 resize-none"
                    placeholder="Hãy nói gì đó">
                <div 
                    v-on:click="sendComment"
                    class="flex content-center text-xl text-white cursor-pointer size-5 hover:opacity-75">
                    <i class="fa-solid fa-paper-plane"></i>
                </div>
            </div>
        </div>
    </div>
    <!-- End live chatroom -->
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
        props: ["liveId"],
        // components: {component1, component2},

        /**
         * Define global service socket
         *
         * Listing event from socket.io server
         * "ServerSendCommentToClient" is the name of the channel that sends notifications to all clients installed in the server socket
         */
        sockets: {
            // Send data to server
            ClientSendCommentToServer: function (responseComment) {
                this.comment = responseComment;
            },
            // Listen event from server and render data again
            ServerSendCommentToClient: function (responseComment) {
                console.log('server da gui comment');
                console.log(responseComment);
                // Push to the comment list
                this.comments.push(responseComment);
                this.$forceUpdate();
            },
        },
        data() {
            /***********************************************************************************************************
             ******************************* Initialize global variables ***********************************************
             **********************************************************************************************************/
            return {
                msg: 'Hello world!',
                comments: [],
                comment: "",
                check_toxic_comment: 0
            }
        },
        created() {
            /***********************************************************************************************************
             *********************** Initialize data when this component is used. **************************************
             **********************************************************************************************************/
            console.log('Init created component and call to function get data from api server.');
            this.listComment();
            this.joinCommentRoom();
            this.checkToxicComment();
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

            // Leave comment room
            leaveCommentRoom() {
                this.$socket.emit('ClientSendCommentToServer', {
                    id : 1,
                    comment : "",
                    avatar : "",
                    name : "",
                    created_at : "",
                    updated_at : "", 
                    live_id : this.liveId,
                    type : "comment",
                    action: "leave"
                });
            },
            // Join a comment room
            joinCommentRoom() {
                this.$socket.emit('ClientSendCommentToServer', {
                    id : 1,
                    comment : "",
                    avatar : "",
                    name : "",
                    created_at : "",
                    updated_at : "", 
                    live_id : this.liveId,
                    type : "comment",
                    action: "join"
                });
            },
            // Send a comment room
            sendCommentRoom(name, avatar, _comment) {
                console.log('goi vao send coment');
                this.$socket.emit('ClientSendCommentToServer', {
                    id : 1,
                    comment : _comment,
                    avatar : avatar,
                    name : name,
                    created_at : "",
                    updated_at : "", 
                    live_id : this.liveId,
                    type : "comment",
                    action: "send-comment"
                });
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

            async listComment() {
                try {
                    const token = localStorage.getItem('access_token');
                    const callAPI = await axios.get('/api/comments?live_id=' + this.liveId, {
                        /************ Attach param for request here ***************/
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Accept': 'application/json'
                        }
                    });
                    console.log(callAPI.data);
                    this.comments = callAPI.data.data;
                } catch (err) {
                    console.log(err);
                }
            },

            async checkToxicComment() {
                try {
                    const token = localStorage.getItem('access_token');
                    const callAPI = await axios.get('/api/check-toxic-comment', {
                        /************ Attach param for request here ***************/
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Accept': 'application/json'
                        }
                    });
                    console.log(callAPI.data);
                    this.check_toxic_comment = callAPI.data.data;
                } catch (err) {
                    console.log(err);
                }
            },

            /**
             * Function send comment to server.
             */
            async sendComment() {
                if (this.comment == "" || this.comment.length > 255) {
                    return null;
                }
                try {
                    const token = localStorage.getItem('access_token');
                    let commentFormData = new FormData();
                    commentFormData.append('comment', this.comment);
                    commentFormData.append('live_id', this.liveId);
                    let responseComment = await axios.post('/api/comment', commentFormData, {
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Accept': 'application/json'
                        }
                    });
                    // this.comments.push(responseComment.data.data);
                    
                    // TODO call to socket.io
                    this.sendCommentRoom(
                        responseComment.data.data.name, 
                        responseComment.data.data.avatar,
                        responseComment.data.data.comment
                    )
                    this.comment = ""; // Clear data input comment after commented.
                } catch (err) {
                    console.error('Send comment error:', err);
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
