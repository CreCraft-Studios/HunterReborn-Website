const modals = Object.freeze({
    SET_USERNAME: `<div class="modal fade" id="modUsername" data-bs-backdrop="static">
            <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div class="dark modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Choose your username</h5>
                    </div>
                    <div class="modal-body">
                        <input type="text" placeholder="Username" aria-label="Username" id="intUsername"
                            style="width: 100%;">
                        <p id="dnErr"></p>
                        <button type="button" class="btn btn-success" id="btnUsernameSave">Save</button>
                    </div>
                </div>
            </div>
        </div>`,

    PURCHASE_COMPLETE: `<div class="modal fade" id="modPurchase">
            <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div class="dark modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title"></h5>
                    </div>
                    <div class="modal-body">
                        <p></p>
                    </div>
                </div>
            </div>
        </div>`,

    UPDATE_REQUIRED: `<div class="modal fade" id="modUpdateRequired" data-bs-backdrop="static">
            <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div class="dark modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Launcher update required</h5>
                    </div>
                    <div class="modal-body">
                        <p>Your current Hunter Reborn Launcher is out of date and is no longer supported.</p>
                        <p>Please download the latest version 
                            <a href="https://github.com/CreCraft-Studios/HunterRebornLauncher/releases" style="color: #f9370d;" target="_blank">Here</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>`,

    DELETE_ACCOUNT: `<div class="modal fade" id="modDeleteAccount">
            <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <div class="dark modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Are you sure?</h5>
                    </div>
                    <div class="modal-body">
                        <p>Are you sure you want to delete your account?
                            <br>
                            Once you've deleted your account all of your account data will be immediately and permanently removed from our database and <strong style="color: red;">THIS CANNOT BE UNDONE OR REVERSED</strong>
                            <br>
                            <br>
                            <strong>Important:</strong> If your account is currently banned, your account provider information may still be retained in our database for ban enforcement purposes, even after requesting account deletion.
                            <br>
                            But your other details such as profile, harvest, hunts, etc. will be deleted.
                            <br>
                            <hr>
                            To delete your account enter <strong>DELETE-MY-ACCOUNT</strong> in the input field below then click delete
                            <br>
                            <strong style="color: red;">REMEBER THIS CANNOT BE UNDONE ONCE YOU'VE CLICKED 'DELETE'</strong>
                        </p>
                        <input type="text" id="modInputDelete">
                        <button type="button" class="btn btn-danger disabled" id="btnDeleteAccount"><i class="bi bi-trash"></i> DELETE</button>
                    </div>
                </div>
            </div>
        </div>`,

    GAME_SETTINGS: `<div class="modal fade" id="modGameSettings" data-bs-backdrop="static">
            <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div class="dark modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Game Settings</h5>
                    </div>
                    <div class="modal-body">
                        <div class="form-check">
                            <label class="form-check-label" for="gsFullScreen">Full Screen</label>
                            <input class="form-check-input" type="checkbox" id="gsFullScreen" data-gs-key="fullscreen"
                                data-gs-type="bool">
                        </div>
                        <hr>
                        <div class="form-check">
                            <label class="form-check-label" for="gsVerticalSync">Vertical Sync</label>
                            <input class="form-check-input" type="checkbox" id="gsVerticalSync" data-gs-key="vertical_sync"
                                data-gs-type="bool">
                        </div>
                        <hr>
                        <div class="form-check">
                            <label class="form-check-label" for="gsResolution">Screen Resolution</label>
                            <select class="form-select" id="gsResolution">
                            </select>
                        </div>
                        <hr>
                        <div class="form-check">
                            <label class="form-check-label" for="gsSceneComplex">Scene Complexity</label>
                            <p>Scene complexity handles vegetation density and render distance. For render distance, Low
                                settings will grant 220m maximum horizontal vision. Medium settings will grant 270m.
                                High/Very High will grant 320m.</p>
                            <select class="form-select" id="gsSceneComplex" data-gs-key="scene_complexity"
                                data-gs-type="select">
                                <option value="0">Low</option>
                                <option value="1">Medium</option>
                                <option value="2">High</option>
                                <option value="3">Very High</option>
                            </select>
                        </div>
                        <hr>
                        <div class="form-check">
                            <label class="form-check-label" for="gsTexture">Texture Quality</label>
                            <p>High quality textures requires 512MB video card memory in singleplayer and 768MB in
                                multiplayer.</p>
                            <select class="form-select" id="gsTexture" data-gs-key="texture_quality" data-gs-type="select">
                                <option value="0">Low</option>
                                <option value="1">Medium</option>
                                <option value="2">High</option>
                            </select>
                        </div>
                        <hr>
                        <div class="form-check">
                            <label class="form-check-label" for="gsShadow">Shadow Quality</label>
                            <select class="form-select" id="gsShadow" data-gs-key="shadow_quality" data-gs-type="select">
                                <option value="0">Low</option>
                                <option value="1">Medium</option>
                                <option value="2">High</option>
                                <option value="3">Very High</option>
                            </select>
                        </div>
                        <hr>
                        <div class="form-check">
                            <label class="form-check-label" for="gsAntiAliasing">Multisample Anti-Aliasing</label>
                            <select class="form-select" id="gsAntiAliasing" data-gs-key="anti_aliasing"
                                data-gs-type="select">
                                <option value="0">1x</option>
                                <option value="1">2x</option>
                                <option value="2">4x</option>
                                <option value="3">8x</option>
                            </select>
                        </div>
                        <hr>
                        <div class="form-check">
                            <label class="form-check-label" for="gsFilter">Anisotropic Filtering</label>
                            <select class="form-select" id="gsFilter" data-gs-key="anisotropic_filtering"
                                data-gs-type="select">
                                <option value="0">off</option>
                                <option value="1">1x</option>
                                <option value="2">2x</option>
                                <option value="3">4x</option>
                                <option value="4">8x</option>
                                <option value="5">16x</option>
                            </select>
                        </div>
                        <hr>
                        <div class="form-check">
                            <label class="form-check-label" for="gsContextHelp">Contextual Help</label>
                            <input class="form-check-input" type="checkbox" id="gsContextHelp" data-gs-key="context_help"
                                data-gs-type="bool">
                        </div>
                        <hr>
                        <div class="form-check">
                            <label class="form-check-label" for="gsExtendedAudio">Extended Audio Memory</label>
                            <input class="form-check-input" type="checkbox" id="gsExtendedAudio" data-gs-key="audio_memory"
                                data-gs-type="bool">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-success" id="modGSBTNSave"
                            data-bs-dismiss="modal">Save</button>
                        <button type="button" class="btn btn-light" data-bs-dismiss="modal"
                            id="modGSBTNCancel">Cancel</button>
                    </div>
                </div>
            </div>
        </div>`,

    UPDATE_AVAILABLE: `<div class="toast-container position-fixed bottom-0 end-0 p-3">
            <div id="notification" class="toast" role="alert">
                <div class="toast-header">
                    <strong class="me-auto">Launcher Update Available</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
                </div>
                <div class="toast-body">
                    There is a new version of Hunter Reborn Launcher.
                    <br>
                    It's recommended to install the latest version.
                    <br>
                    You can get download the update <a href="https://github.com/CreCraft-Studios/HunterRebornLauncher/releases" target="_blank">here</a>
                </div>
            </div>
        </div>`

});