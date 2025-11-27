<template>
  <div class="">
    <div data-v-9774ec9a="" class="index-container transitionBody">
      <div data-v-9774ec9a="" class="warpper">
        <div data-v-9774ec9a="" class="my-swipe van-swipe">
          <div class="van-swipe__track" style="transition-duration: 500ms; transform: translateX(0px); width: 1125px">
            <div v-if="type == 1" data-v-9774ec9a="" class="van-swipe-item" style="width: 375px">
              <div data-v-9774ec9a="" id="InvitationLink">
                <div class="toptitle">
                  <img
                    @click="back()"
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAcCAMAAABf788oAAAAY1BMVEUAAABCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RQgGFKAAAAIHRSTlMA2PXq4UEPClAaEwcE8MuMeXJuYlxLOSYdFdHOxYJpK96XPVsAAACFSURBVBjTbdBHAoMwDERR2aaaXgOpvv8pw3ihCAXt3t9pSN5ou5O7EEIq/Doclp972NTsIbpiv+EkZ0/KM+wydqG8wI1np7Dd2Wt0yf5Eb2wyCDdSoRdhcyiDKHWLMsryQJlEqQzK/FcKUfLkoqhBM3ddVlF8o5/YLWYmceVRnnQq7d1/AStvEColYC1nAAAAAElFTkSuQmCC"
                  />邀请链接
                </div>
                <div class="banneLink"><img src="https://ws1001-qnn7q-wso2s.zxkjhm.com/ng181/static/images/invite/invite_home_detail.png?v=1.1" /></div>
                <button @click="show = true" class="inviteBanne van-button van-button--default van-button--normal">
                  <div class="van-button__content"><span class="van-button__text">立即邀请</span></div>
                </button>
                <div style="height: 150px; width: 100%"></div>
              </div>
            </div>
            <div v-else-if="type == 2" data-v-9774ec9a="" class="van-swipe-item" style="width: 375px">
              <div data-v-9774ec9a="" id="DetailRecord">
                <div class="toptitle">
                  <img
                    @click="back()"
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAcCAMAAABf788oAAAAY1BMVEUAAABCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RQgGFKAAAAIHRSTlMA2PXq4UEPClAaEwcE8MuMeXJuYlxLOSYdFdHOxYJpK96XPVsAAACFSURBVBjTbdBHAoMwDERR2aaaXgOpvv8pw3ihCAXt3t9pSN5ou5O7EEIq/Doclp972NTsIbpiv+EkZ0/KM+wydqG8wI1np7Dd2Wt0yf5Eb2wyCDdSoRdhcyiDKHWLMsryQJlEqQzK/FcKUfLkoqhBM3ddVlF8o5/YLWYmceVRnnQq7d1/AStvEColYC1nAAAAAElFTkSuQmCC"
                  />礼金介绍
                </div>
                <div class="record">
                  <div class="detail_ban">
                    <div class="detail_img"><img src="https://tupian.fenghuang8866.com/ng/yaoqingfengmian4.jpg" alt="#" class="record_two" /></div>
                  </div>
                  <div class="detail_ban">
                    <div class="detail_img"><img src="https://tupian.fenghuang8866.com/ng/yaoqingfengmian2.png" alt="#" class="record_two" /></div>
                  </div>
                  <div class="detail_ban">
                    <div class="detail_img"><img src="https://tupian.fenghuang8866.com/ng/fengmian2.png" alt="#" class="record_two" /></div>
                  </div>
                  <div class="detail_ban">
                    <div class="detail_img"><img src="https://tupian.fenghuang8866.com/ng/fengmian3.png" alt="#" class="record_two" /></div>
                  </div>
                  <div class="detail_ban">
                    <div class="detail_img"><img src="https://tupian.fenghuang8866.com/ng/yqewjlfengmian.jpg" alt="#" class="record_two" /></div>
                  </div>
                  <div style="height: 200px; width: 100%"></div>
                </div>
              </div>
            </div>
            <div data-v-9774ec9a="" v-else-if="type == 3" class="van-swipe-item" style="width: 375px">
              <div data-v-9774ec9a="" id="defitscont">
                <div class="toptitle">
                  <img
                    @click="back()"
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAcCAMAAABf788oAAAAY1BMVEUAAABCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RCR1RQgGFKAAAAIHRSTlMA2PXq4UEPClAaEwcE8MuMeXJuYlxLOSYdFdHOxYJpK96XPVsAAACFSURBVBjTbdBHAoMwDERR2aaaXgOpvv8pw3ihCAXt3t9pSN5ou5O7EEIq/Doclp972NTsIbpiv+EkZ0/KM+wydqG8wI1np7Dd2Wt0yf5Eb2wyCDdSoRdhcyiDKHWLMsryQJlEqQzK/FcKUfLkoqhBM3ddVlF8o5/YLWYmceVRnnQq7d1/AStvEColYC1nAAAAAElFTkSuQmCC"
                  />明细记录
                </div>
                <div class="contentbox">
                  <div class="contentboxinner">
                    <div class="collebox" :class="{ colleboxac: !show2 }">
                      <div class="lvtitle" @click="(show2 = !show2), (show3 = false)">
                        <div>
                          <img
                            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAgCAYAAAAv8DnQAAAArElEQVQ4jaWTywkCQRBEq9ceZtcPnszJEMxhwxDMwOgEE/Ci4AfnK3sUdrsE+1pvisfMtBzOdQvgCGCD77kA6GV/KlcAa4zPTXPCYiIcZqkp1ReA1QTwHACjANAUCRApEAprMHNooA2BSIY3Bagku4e/HWJkDsHMf5Ckr8n/QyKSOZk5tGQGFNuhsc8DWu0CqHNiA94ToG1nnZHP1XfyMJb3rs41O5Hx9a8V/QeudVM7RB2hpAAAAABJRU5ErkJggg=="
                            alt="#"
                          />
                          下级概览
                        </div>
                        <img
                          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAMCAMAAABV0m3JAAAAS1BMVEUAAABrco1rco1rco1rco1rco1rcY5rco1rco1qco1sco1odItxcY5rco1rc4xqcY5rc4xrc4xrc4xrdIttco1sdItqco1md4hrco3DFMCXAAAAGHRSTlMA8+7s5eLOwW4+KBYJ3Ni2qaBFNzEhHQ9epc2MAAAAT0lEQVQI123IWQJAIBQF0BeaM093/yuliIrzeSiaGq6poHGa81vgMZOeYQiq9b2txq2x8SzHo92vcx0SwoUUyEh/EoWeaMDHSPhBqmKFWh3RBAwLMeNDCgAAAABJRU5ErkJggg=="
                          class="ngblue"
                        />
                      </div>
                      <div class="showdetbox withSoild">
                        <div class="showdetdiv">
                          <div>下级成员统计</div>
                          <div>0</div>
                        </div>
                        <div class="showdetdiv">
                          <div>本月新增</div>
                          <div>0</div>
                        </div>
                        <div class="showdetdiv">
                          <div>本月活跃成员</div>
                          <div>0</div>
                        </div>
                      </div>
                      <div class="showdetbox withSoild">
                        <div class="showdetdiv">
                          <div>本月有效活跃</div>
                          <div>0</div>
                        </div>
                        <div class="showdetdiv">
                          <div>今日新增</div>
                          <div>0</div>
                        </div>
                        <div class="showdetdiv">
                          <div>今日活跃</div>
                          <div>0</div>
                        </div>
                      </div>
                      <div class="showdetbox monySoild">
                        <div class="showdetdiv">
                          <div>
                            本月新增有效会员
                            <span class="van-popover__wrapper" actions-direction="horizontal"
                              ><i class="van-icon van-icon-info" style="margin-bottom: -3px"><!----></i></span
                            >
                          </div>
                          <div>0</div>
                        </div>
                        <div class="showdetdiv">
                          <div>本月存款(元)</div>
                          <div>0.00</div>
                        </div>
                        <div class="showdetdiv">
                          <div>今日存款(元)</div>
                          <div>0.00</div>
                        </div>
                      </div>
                    </div>
                    <div class="collebox" style="margin-top: 10px" :class="{ colleboxac: !show3 }">
                      <div class="lvtitle" @click="(show3 = !show3), (show2 = false)">
                        <div>
                          <img
                            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAgCAYAAAAv8DnQAAAArElEQVQ4jaWTywkCQRBEq9ceZtcPnszJEMxhwxDMwOgEE/Ci4AfnK3sUdrsE+1pvisfMtBzOdQvgCGCD77kA6GV/KlcAa4zPTXPCYiIcZqkp1ReA1QTwHACjANAUCRApEAprMHNooA2BSIY3Bagku4e/HWJkDsHMf5Ckr8n/QyKSOZk5tGQGFNuhsc8DWu0CqHNiA94ToG1nnZHP1XfyMJb3rs41O5Hx9a8V/QeudVM7RB2hpAAAAABJRU5ErkJggg=="
                            alt="#"
                          />
                          数据列表
                        </div>
                        <img
                          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAMCAMAAABV0m3JAAAAS1BMVEUAAABrco1rco1rco1rco1rco1rcY5rco1rco1qco1sco1odItxcY5rco1rc4xqcY5rc4xrc4xrc4xrdIttco1sdItqco1md4hrco3DFMCXAAAAGHRSTlMA8+7s5eLOwW4+KBYJ3Ni2qaBFNzEhHQ9epc2MAAAAT0lEQVQI123IWQJAIBQF0BeaM093/yuliIrzeSiaGq6poHGa81vgMZOeYQiq9b2txq2x8SzHo92vcx0SwoUUyEh/EoWeaMDHSPhBqmKFWh3RBAwLMeNDCgAAAABJRU5ErkJggg=="
                          class="ngblue"
                        />
                      </div>
                      <div class="listTag">
                        <div class="van-tabs van-tabs--line">
                          <div class="van-tabs__wrap">
                            <div role="tablist" class="van-tabs__nav van-tabs__nav--line" style="border-color: rgb(48, 132, 255)">
                              <div role="tab" aria-selected="true" class="van-tab van-tab--active" style="color: rgb(48, 132, 255)"><span class="van-tab__text van-tab__text--ellipsis">礼金记录</span></div>
                              <div role="tab" class="van-tab"><span class="van-tab__text van-tab__text--ellipsis">好友明细</span></div>
                              <div class="van-tabs__line" style="background-color: rgb(48, 132, 255); transform: translateX(94px) translateX(-50%)"></div>
                            </div>
                          </div>
                          <div class="van-tabs__content">
                            <div role="tabpanel" class="tagone van-tab__pane" style="">
                              <div class="yxdivbox yxdivTime">
                                <div class="selediv tiemselediv">
                                  2024-07-26<img
                                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAMCAMAAABV0m3JAAAATlBMVEUAAABrcY1gc4Zqco1rco1rco1rcYxqco1qco1rcY1qcI1qc4xrco1rb4tmbYNrco1rco1qco1rco1sco1pc4xsb4xscY5nbYxoaItrco1zwfScAAAAGXRSTlMA8wrs5vXi0ce8PzUiGxHc16ifdG1HLSoWMtagrQAAAFdJREFUCNdlz0cWgCAAA9GAKB174f4XlYeolL+cVYK19xWygfhGh7mNC6ism6QAFWUTFIHjeeMOkR3/Nl1IDHvbYPE5u6cxg4wmceCBggrHiEZlZ4NCcgOqzA2/OZg9RgAAAABJRU5ErkJggg=="
                                  />
                                </div>
                                <font>至</font>
                                <div class="selediv tiemselediv">
                                  2024-07-26<img
                                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAMCAMAAABV0m3JAAAATlBMVEUAAABrcY1gc4Zqco1rco1rco1rcYxqco1qco1rcY1qcI1qc4xrco1rb4tmbYNrco1rco1qco1rco1sco1pc4xsb4xscY5nbYxoaItrco1zwfScAAAAGXRSTlMA8wrs5vXi0ce8PzUiGxHc16ifdG1HLSoWMtagrQAAAFdJREFUCNdlz0cWgCAAA9GAKB174f4XlYeolL+cVYK19xWygfhGh7mNC6ism6QAFWUTFIHjeeMOkR3/Nl1IDHvbYPE5u6cxg4wmceCBggrHiEZlZ4NCcgOqzA2/OZg9RgAAAABJRU5ErkJggg=="
                                  />
                                </div>
                              </div>
                              <div class="yxdivboxasd yxdivGift">
                                <div>重置</div>
                                <div>查询</div>
                              </div>
                              <div class="tablebox">
                                <div class="tableboxinner">
                                  <div id="#rtfixedbox" class="rtfixedbox">
                                    <div class="rtfixedboxinner cashGift" style="width: 375px !important">
                                      <div class="lineboxdiv" style="width: 92%; margin-left: 4%">
                                        <div>日期</div>
                                        <div>礼金</div>
                                        <div>备注</div>
                                      </div>
                                    </div>
                                  </div>
                                  <!---->
                                </div>
                                <div class="nonedat">
                                  <img
                                    src="data:image/png;base64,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"
                                    class="nonedatImg"
                                  />
                                </div>
                              </div>
                            </div>
                            <div role="tabpanel" class="tagone van-tab__pane" style="display: none"><!----></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <!----><!---->
              </div>
            </div>
          </div>
          <div class="van-swipe__indicators"><i class="van-swipe__indicator van-swipe__indicator--active" style="background-color: white"></i><i class="van-swipe__indicator" style=""></i><i class="van-swipe__indicator" style=""></i></div>
        </div>
        <div data-v-9774ec9a="" class="bottom-taps">
          <div @click="type = 1" data-v-9774ec9a="" class="bottom-taps-list">
            <img
              data-v-9774ec9a=""
              v-if="type == 1"
              src="data:image/png;base64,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"
              alt="#"
            />
            <img
              v-else
              data-v-9774ec9a=""
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAMAAAApWqozAAABDlBMVEUAAAC4wd61vt3ByeO5wt+7xOC2wN20vNy/xuHAyOLDy+PL0ui8xuDGzubO1Om7w+DEzOS2v93Iz+a4wd/S1+u+xuG2v920vN20vdy3vt3Q1uq6wuDDyuTCy+SyvNzByOLDyuS8xeGzu93K0Oe0vt23wd/GzeW4wd7ByeO1vt7AxuK8xOCyu9u2v964wN67wt+1vty7w+C9xuG0vd3O1OrK0ejByeK6w9+7w+DN0+i9xuG8xeC4wd+9xeC+xuG1vt29xeG/yOLO1Oi1vt22v966wt65wd/GzeW+x+Gyu9u8xeDGzeXDyuO2v93FzeS/xuK4wd+zvt3L0efCyuO1vt3R1erByOPDyuOyweCvv99PPmTSAAAAWnRSTlMA5ubm5ubm5ubm5ubm5ua55rnmueapqR3Zg+a1rrnMubXmuebZvbm1qFbmqcufr659W9XFwcHBvqOEuK+VhGLOwYOBd2hN0MzBwLuooot5b2oY3Nza17KZISAaniSSAAACrklEQVQ4y7XT20LaQBCA4Yk5bkIgoEAMisaoBKJWobYULFrPx6o99/1fpDO7G0gIXva/8ebLmgw7ADCJ17I9HgHvaDgej9/xDrDhBLA1N3KoKIpqtZrrut5vwPbDHmM9iyqVdF3XtAbAs+sEKytBEJQp/pR7BdANmW3bqqrSE/KBS1iP0GIZXdsFqPRsz5OaLOEx7DoFWzsGOFPteatXYJPwz/fUMfYNLZ08Ymi/f6Bub8/O+mi1lsDnkPbg4kfSazA8N4a0VbQcByvBDMee6wqsqlmsaRIHwSdIq9uI1xFbeaxMcTmDVRy0xKxexOVyHnsSsxxWNKUDm9Ec9iTGmeWwQriWwwnNl3DIrCw2Zvh8hnFkhJdDayF2ys5XSBv2VFvdQKzj7zaEtIspdpybh7iOJUnSx/lKXCr1k4bsVOANwpHr2SrGemgl5vdBUzCDwj9V+OXyu+NidHMohriqi1tMoeePHMDEixx56dM7KXDBGrhCj+68tfoA11rB7vNlW9vF1nkb1OgE4KTCW+ZVsUYX/m/dpDKqiOT/pNeoil75pm/xGmLnMQsLQ53SrgFO5Xz/EDbNJcw0YSJ3PrubFRydIubQJNxeMkhvQ6u48xIrGYwRvi/svMCGsgCP6C1u4jiu8/jOz7AB1CDFLYZ3MnNF0RIeGNwal13MN4UmrKpfprihYcvyZANbMjGBf0DLymNF4NcmdUkae2ryOGYFLLvCmVEXwCPM2OccVqa4K1/2MMW08zmszPAV4tzJuPNZTB/29smhVcBVgP025Uvst/ewO2jRzj9Likjitrw7T4eYb4qgQzt/v5p2KvGWnANQA2F9ufNabud3CIuahPdS3JE7L7h4ZPAWftEW7vxiDJ2FOz+Qc/hLePqBAC/JR2pH1jgC7MDfpnx+8p3Pa/8DAuhgajk4KuAAAAAASUVORK5CYII="
              alt=""
            />
            <p data-v-9774ec9a="" :class="{ tapsactive: type == 1 }">邀请链接</p>
          </div>
          <div @click="type = 2" data-v-9774ec9a="" class="bottom-taps-list">
            <img
              data-v-9774ec9a=""
              v-if="type == 2"
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAArCAMAAAA0X5qLAAACvlBMVEUAAAAygOocaOcufOxGmPAzgu1Wq/NRlP9fs/ddsfccaucfbOgbaOcjcOomc+ozgu12y/sxgetDlfE6i/B90/xfs/dAjvFrxfs6kfEqeu9Eh/9NofNarfUcaOc0ge1vxfp70v1itvhFl/E1he12zPtVqPR2zfxVp/Uwf+wfaug7i+4caedcr/cndepTpvM1g+0hbuhpvvgdaecjcek1he4ea+gjcOkndeomc+pOofIpduogbOkwgOw4iu0odeopduovfetJnPEpd+skcOoygew3h+171P0odeoib+lKnPIqeesseuwkcOkufeshbuk+je8lcukxfuwpd+pgtvZGlvAqeupuwfpou/ljuPY1guxKm/JAku1luvhbrvVCk/AufOshb+h0yvs6iu41hO0fbOh3zvxImvEhb+lluvhcrvUjcOgcaehluvhrwPlKnPFAku9pvfhPovNmvPg8jO5ElfBKnPI7jO50yvscaOZElu90yftQo/M6i+5XqvQreelqwPplufhKm/E1hu05iO170fxAke8jbug5iu4odepImvE6iu590/5uw/lOovN91f1MnfJBke81gu1uwvlLn/JbrvUib+lvw/o5iO1CkvF91f1yyPlKnPJaq/Vhtfc+je4gbuhxxvtFmO9ClPA1hu41hu1wxPpGl+8yguxBkO9twvlxw/hQpPR1yftgtPcwgOk+k+4lcOZOo/Jgs/has/gwgO8caOcfbOgdaucreuskcekhb+hVp/RTpfNOofJMnvI8jO5XqvRQo/NGl/BElfA+ju8pd+ondepZrPVKnPFAke8vfuxImvFCk/A6iu44iO0gbehbrvUxgOwufOs2hu0zguwmdOkjcOhdsfY1hO1fs/Zjt/dhtfdnvPhyyPpwxvpluvhvxPptwvlrwPlpvvh0yvt3zvx2zPt50Px60fx80/051sFTAAAAtXRSTlMAJPBrTioJBvjw6dfXkHZwW01GMS8pIhMREAT59PPy8fDw6uno5uHe3d3b2dbU0dHRzcvFwb27ubOxqainoqCWh4R+fHhzb29oZ2NcXFdUTEtGQTczMC8rGxoTDvn5+fn39vb19fDw7urq5OTg39zb2tfW1dLQzs3FxMPDw7+9u7u7urm3tLSysrGvrqWko6Kin56cmpSRkI+LhoaDfHt5eG9paWVkYmBeVE1GPT06LSknJSUgbByBggAAAqNJREFUOMuN03VbFFEUx/HfuoWkgHR3h3SDdCNddnd3d3d3dxdpYAAKiordifUu3JnZkTm7+Djfvz/Pfc49cwd8FqlL3Ye5zt5dgr+Z7Z3n4TYpMkMBjVIdf/38/qPjw8fPm5Vgs95679a167dv3LzvfJza9b95++XrxDKoKvPl7YM7d3cK7S6B/fZ+pBlgNkpgH7bs77Q9if30VufyFVtiGxvk4Fujtg6cffdGpx9vh3O2LZa3CkfWOpy2KOnF2ldP1HZaUaWJM2MfuSj5Kbhzj0HVQqFdBFUnGfvs9VUec/OeAtM+Hd7a9AZTHmufS6DOlb3buFKL0sJzhb78ueNlMpnJBVNv1nqCb4Z6D325GegeWNvuqT65hzu/s3/b1qe1iaztEGVrm9IAxSCRtvmFFc6KtnUF6CHa1mXjoIa16bSDqX2ZhO3E+l+q2MDbWEtJgNDWb8Nacu4ZAKs4uxpAvtA+jsYCMu86qJrF2LlQFSO01aHQeGfMe1BOaGzwVgJIILY6CJM19nAIQEVDmyUAI2prfDBWc2eHAZiaApBq2JoxcNKw/VvywGbcOoDaKjs4ETu1yNLcnMMSiVWxn9BWdUN3cq4JSH0ElsXkG2+kOK7Tcpi+hykrliwOOQEgan74Sj9iVdi2i7cTA1jTu7HZwY3aHUeMjJLPA8g0TEs3ILZKFx7EpoBkKLQ1XvAnMxylOF1oqwMxh8w7JNk4JyermNladm7ugaFCWx+MyC7+i3jAmr0bsXUR2KJtmwwBjNayzXHYo22bw4GLA7VsUwIyuvo3wwxGaNtaKWTE0ndGbasxzEXbdjmwTKwNAFA5XZy1l4ApJcTlv9Z+UznUKcrl+ZnSxPioiLDgQD09PS9dXR99ff2gmaHLow2SpFkFciuG/QER8UeWrpJ8BAAAAABJRU5ErkJggg=="
              alt="#"
            />
            <img
              data-v-9774ec9a=""
              v-else
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAArCAMAAAA0X5qLAAABXFBMVEUAAAC1v923wN60vNy8xOC+xuHCyuPByeK6w9+5wt/EzOTIz+bAyOK7xODL0ujGzubN0+jDy+O8xuDK0OfFzeTP1em/xuK1vt23v962wN67xN++xeLFzMy+xuG0vt29wd+7w+DDyuO1vd26w+C1v927xOC2v93AyOK2v961vt22v964wd62v965wN69xOC8xeK/xuC1v9y0vN27xOC2v961vt21vt20vt22v967xN+2v963wd60vd3ByeS6xeC1vd68xOG8wd+5w9+6w+DAx+LDyuPEy+S7w+DCyuO8xeDCyuPCyuO4wd61vdy7w+C4wN28xOC8xeG+xeG9xOC1vty3wd28yOO2wN67xOC9xeC6w+DBx+O5w9+/yOLCyOK3wN69xOG1vtzEy+S4wN7M0+jN0+mzvdvAx+O/xuHI0ObH0OfAx+HCyeO1wN3DyeO1vd3Ey+TM0ui5wt/Fzeblx8eSAAAAdHRSTlMA5ubm5ubm5ubm5ubm5ubm5ubm5ubm5sIfYCgRBdnZDubg0cS9sKmTjIRqV0VCNC0r5tzQxrOnlXFqZVxTUD4lIRcJ4+DY0sjGvrupoqGfmZKCd2NOSCPi3tbTwLqfe3ptOuHe2tjXzsrJvLWwraV4cFpKRoiwx38AAALpSURBVDjLjdNXd9pAEAXgEVrJsAJhTCyaHTC9Y9NMM8W9927HJb3X/39OdkRbRQ/hPunhY9i90sAwgfr37Y3Nrw+LMIr/NLZVihw2V+GfnG1Qp+J2K06amAM9c0lCJEnTJFLKGG1CVtRpjOpWtnvA0osQbQpjZ/yEtw9UmZ6dnUWsqsrmJcDlLbHLssysXZIk8jS2izJn2VEWut1raWpsZ4ijM8KvnKpu3+pWYXp9aOd1S8jx0K5u4ODpd38Ci58VtE7KJNrdQrB9g9ZRmhtWRFWc+wuf95zMvqDUhXYPWDJWZh1W7wAXqIrnXQHMz9dDu3AKmKwtxOwIw6aKd/vkD/jz+fydazB3+/dFtu0vlG0hZrdgmF039uB2LrBXoNlltHoPDpvNZrHYmLVGun268sGlDDqjONQ1tBLezBpCy35U062dKmq/M+5u/X5Ro9X/ocF6W5/QWq6CkJcnsphnWJHdk1hMC56o22AXxvbaaIUanFCFs7uXgYQ2sMeB7j1vhRQkqMLNbeNn1beHANC2cFY4gj2qcOdNAEuMMBvDp2WLZWyFb/CF8nezn+JCRQiJ4Ff2Q+CtEIU76uR7kM5wedfWAgDQENCNrOCBj9TY2YwPVwd33CcIBiuEYd5l7Hed5EBPTrjiLOYlYs7uFIJebx97vcFClLeIZX5uDrjgdLQ85qx0bMTLaDh8Ixu+h539ajyeQRevHnjEJSOen+ItCeEbO2Jdi4IpRSjZeUtOfGeNeh6XOt3wpQyDxTBsabytgyFp3opl2NE462gacVPkrBiFmMRZx5v6xfl5y89ctnV+kS6KnBUrcChp/F7YsNcUXhBjsOIBJIk2tohZ0gAQ5i8n6knCo8O8b1WATtFkxUdoWmfMuxlPvRdNVvRB1kpMlp17yWzFLHhtxGz5iKN0APatE9ooAATvQxPZohcw6djt2v/sy2QPBlnt+XMZXy15tB+vRMseTzkc9rBUKtWD5VTN13ruBJH9BabFaXOQY7diAAAAAElFTkSuQmCC"
              alt=""
            />
            <p data-v-9774ec9a="" :class="{ tapsactive: type == 2 }">礼金介绍</p>
          </div>
          <div @click="type = 3" data-v-9774ec9a="" class="bottom-taps-list">
            <img
              data-v-9774ec9a=""
              v-if="type == 3"
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAMAAAApWqozAAAC8VBMVEUAAAAcaOcgbehEl+gebOhgtP4lc+kjcekoduoreutDlPAdaugib+lJmvE5i+o5ie5ftPZwxvpNoPIcaOgcaOhluvh4z/x1zPtTpvRAkO88jO4+jvA3hu0zguwxgOwwfustfetqv/lovPhWqfQ1hO0fbOgufPBTpvRtw/lQovNswflcsPZGl+9Yq/Ukc+kkcul70vxarvVBkvFKm/FXqvU+j+9zyftitvcqeetdsfZXqvVMnvMvfew3h+0hbuhluvgib+lgtPZcsPVOoPNImfE0g+1pvvkmdOkebOgxgOwse+sndeo7i+43h+5mu/hFlvA6iu4ib+litvdesvZCk/AodupFlvEib+lftPZ1zPxitvdarfVKmvFFlvBPofM0g+0ufOsqeOowfuwjcelzyvsreet3zvxswvlkufdarvVQovM8je4gbegqeOt80/1swflQovMxgOx70/1ovfhUp/VSpfNOoPJMnvI/j+9xx/tElvEvfew9jO970v160vwpeOpmvPhkufhGl/BDlPB81P1DlfAlcul91P04ie4odOozg+wufew/kPBJmvE8jO8odepuw/o9je86iu40hOwreusvfexhuPdImfFjxP9XqvVTpvQwfutuxPpGmPF/1v1yyPs+ju86iu5YrfVHmfEhbuhVqPRSpfM1hO07i+44iO1AkPAndOparvVCk/BOoPJBkvA4h+0reOuA2P4lc+p91PxMnvIufepImfJWqfV/1v1Km/Awfuwqd+o+j+6B2f48je8zg+0ufuuA1/9HmvEvfuuB2v9htvZbr/RuyPpVqvUkd+0pd+pPovM4iO14zvxitvdovfgzguxElfB50P1kuPhesvZSpPQreepUp/Rbr/Vqv/k3ie1yx/ptwvkwfewndeo3he0se+ojb+o/j+8jcuhNofJQpPRKnPNgv/9GmPE3h+1+1v0/j+8zg+0vfesseusqd+omdOpCk/A7jO4xgOyA2P5rwPlvxfpjuPdPofNarvWcVDhVAAAA6XRSTlMA5uYL5gvm5ubm5ubm5gjm5+bm9dvm5ubm5ubm5ubm5ubm5ubm2xH15+fm5ubm2/bm5hH39fXm5tzb2/b29fTc3Pb29vb29fX19PTd3Nz29vb29fX19eXk3Nvb29vb09PTeWv99vb19fX19fX17+bc3Nzb29vb29vb2tN7S/z18+7u7uvp6OXk5OTf397V1MezhGxsSz80LwT9/Pv49PDw8PDv7+/q6uno6Ofn5dvZ1NTU0c3Gxsawo52dnZ2RgX55W1ZWU0pHIxkZDvv37enl4+Pd0M7OyLq0sK6mpKSFg3Nubm1lTEM+EGuvXFIAAAPVSURBVDjLjdRlWFNRGAfwV3E2dnfNmfeioE6ZYxYLFZ26zdwmiBgoYgs2IZISAnZ3d3d3d7cLYAPE+OS5557L2FWU/+ff8z7v+Z/zHGBz/tjByeEPBABXl7QICpoyxctr6OBKz64BCPQtdx86fgEcubTfYpkzd85thF9+Dwjw9vYZM6DbwO6/jiLc8qenu8kUMpuzp79Zwt3caoweIoD0yitbNW5SvXqnSpVa71zWNB1cpnu6umojsq2JnF29aKJbDYzhVR43d6zHMjTZZYa7a5uyZWuvzTmDdyC25qhZwOzchNm3c+dhwzY9RTtDXE/G1q2zzow2Sd9vYW3NNWuuAMpXAUl7QLmyYSG2FaPMBtSDJZy1HSt/XwJ/5IhJi23FelsyLsIxixuxlVvkPU8V5McFJe2IqSyxzernnoCDc/Jtq8Z589l9u3SZOm3S9BnDNxSwDVYchslzOct0toDtwUMkGtfD073nQq3DNpSIEeYs12+7tk1r1WpZpYor05nDNlIhPLqItoy/GIaM5uz8Mc47rOo3qEOH8f1vEVtG0xuGjGLtXZ8FTmcbPmLErpkz+/Tp27XXPWxLayiE2bk+D1O5zpyzNFqJbWk5BbNGsTv8uAyFxDcT25I0wivZzv6FsS1Jy2BWAO7hTrdHqWQH/hoxKmxLqWUQFMB21rr7+j/O1rdvcHCwhNhSUiEEeXNvfT2vs65de/VSSiQTiC2P8BTv/9wFZ4sHIuzDWZHoJjO3n9Ncf/8JxBZXCMFrDLHLN+v1+ri4kJA9e+Lj4/fuNRgMRqNx37558khsSyiqgdcAMvdxWoW/Ziklx7ZE1WowtBu2m5Z/hkLy0Q/bcggPHojPtvnnp8Lwez9siyHcuTvbQw/9F5f2JM0duX49RbcRW4zHks7ce464Hxsby9xFdHRwTIxY3BuFkqmlOsZiPMyD63dhfmdKpVKlmjdPI5fTUimZi3EXD8ddbK9bZ+s2/l1gy2ERsWHZVmtOjtmckZGbmZnFswRPFWGrDRt06kNSUlJycrKvr++7Jzf4FmEhTBuH50ZkJ0LBJNAOS4Kue1IPvG+YNc0Jv7HzbblAGez2ZM9mPVXQNj9A821xNQWH2P+39tb+L96ePRsaGjqSyQE/Hd+W90uA4yYtfr9R20gPWTab3U7rdHwbaT8JF0wRf33rfFtyh+0iQEh2keximxEAZlvXFsVOyEoBlDM566KKYEMBJ9Fs3vJPG7nDlvUaSGYbMnJXSFT+Go2cptVSaaBCUZWLIlBN223GFHDk3InDYvSAKYqSyYQo1bgIhTIq4eQ5Vv0GK5SaXZVjKPEAAAAASUVORK5CYII="
              alt="#"
            />
            <img
              data-v-9774ec9a=""
              v-else
              src="data:image/png;base64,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"
              alt=""
            />
            <p data-v-9774ec9a="" :class="{ tapsactive: type == 3 }">明细记录</p>
          </div>
        </div>
      </div>
      <div data-v-9774ec9a="" id="qrcode-bgImg" class="qrcode-container" v-show="show"><img data-v-9774ec9a="" src="/static/img/17219800609Nw8Xe2sP2Jz1gx9.png" class="invite-code" /><img data-v-9774ec9a="" src="/static//img/sseg.png" alt="" class="qrcode-img" /></div>
      <div class="van-overlay" style="z-index: 2020" v-show="show"></div>
      <div data-v-9774ec9a="" class="van-popup van-popup--round van-popup--bottom van-popup--safe-area-inset-bottom van-share-sheet" style="z-index: 2021" v-show="show">
        <div class="van-share-sheet__options">
          <div @click="copy" role="button" tabindex="0" class="van-share-sheet__option">
            <img
              src="data:image/png;base64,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"
              class="van-share-sheet__icon"
            /><span class="van-share-sheet__name">保存链接</span>
          </div>
          <div role="button" tabindex="0" class="van-share-sheet__option">
            <img
              src="data:image/png;base64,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"
              class="van-share-sheet__icon"
            /><span class="van-share-sheet__name">保存图片</span>
          </div>
          <div role="button" tabindex="0" class="van-share-sheet__option">
            <img
              src="data:image/png;base64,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"
              class="van-share-sheet__icon"
            /><span class="van-share-sheet__name">保存二维码</span>
          </div>
        </div>
        <button @click="show = false" type="button" class="van-share-sheet__cancel">取消</button>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  components: {},
  data() {
    return {
      type: 1,
      show: false,
      show2: true,
      show3: false,
    };
  },
  created() {},
  methods: {
    async copy() {
      var link = 'http://cs.vip3329.cc/#/reg';
      try {
        await navigator.clipboard.writeText(link);
        alert('链接已复制到剪贴板');
      } catch (err) {
        alert('复制链接失败');
      }
    },
    back() {
      window.history.go(-1);
    },
  },
};
</script>

<style scoped lang="scss">
.textcenter,
.tiemselepop .btndivs .btndiv,
.tiemselepop .timetitle {
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}

.textcenter,
.textleft,
.tiemselepop .btndivs .btndiv,
.tiemselepop .linedivboxdd div,
.tiemselepop .smtips,
.tiemselepop .timetitle,
.tiemselepop .timetitle span {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.textleft,
.tiemselepop .linedivboxdd div,
.tiemselepop .smtips,
.tiemselepop .timetitle span {
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
}

.textright,
.tiemselepop .linedivboxdd div:nth-child(2) {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.tiemselepop {
  background: #f5f6fa;
}

.tiemselepop .timetitle {
  float: left;
  width: 100%;
  height: 1.17333rem;
  position: relative;
  font-size: 0.48rem;
  font-family: PingFang SC;
  font-weight: 700;
  color: #373c4a;
  background: #fff;
}

.tiemselepop .timetitle img {
  width: 0.32rem;
  height: 0.53333rem;
  position: absolute;
  left: 0.50667rem;
}

.tiemselepop .timetitle span {
  width: 2.08rem;
  height: 1.17333rem;
  position: absolute;
  right: 0;
  font-size: 0.42667rem;
  color: #373c4a;
  font-weight: 500;
}

.tiemselepop .smtips {
  height: 0.8rem;
  font-size: 0.29333rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #828fbe;
  padding-left: 0.4rem;
}

.tiemselepop .btndivs,
.tiemselepop .smtips {
  float: left;
  width: 100%;
  padding-top: 0.4rem;
  background: #fff;
}

.tiemselepop .btndivs {
  padding-left: 0.13333rem;
}

.tiemselepop .btndivs .btndiv {
  float: left;
  width: 2.08rem;
  height: 0.93333rem;
  background: #fff;
  border: 0.02667rem solid #d9ddeb;
  border-radius: 0.13333rem;
  font-size: 0.37333rem;
  font-weight: 500;
  color: #373c4a;
  margin-left: 0.26667rem;
  margin-bottom: 0.26667rem;
}

.tiemselepop .btndivs .btndivac {
  background: -webkit-linear-gradient(left, #2c66ee, #85ccf5);
  background: linear-gradient(90deg, #2c66ee, #85ccf5);
  color: #fff;
  border: 0 solid transparent;
}

.tiemselepop .linedivboxdd {
  float: left;
  width: 100%;
  height: 1.33333rem;
  background: #fff;
  padding: 0 0.4rem;
}

.tiemselepop .linedivboxdd div {
  float: left;
  width: 30%;
  height: 1.33333rem;
  font-size: 0.42667rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #373c4a;
}

.tiemselepop .linedivboxdd div:nth-child(2) {
  width: 70%;
}

.tiemselepop .linedivboxdd div:nth-child(2) img {
  width: 0.16rem;
  height: 0.26667rem;
  margin-left: 0.34667rem;
}

.tiemselepop .spdivline {
  border-bottom: 0.02667rem solid #c6c6ca;
  margin-bottom: 0;
}

#InvitationLink .banneLink,
#InvitationLink .banneLink img {
  width: 100%;
  height: 13.06667rem;
}

#InvitationLink .inviteBanne {
  width: 5.46667rem;
  height: 1.06667rem;
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZoAAABQCAMAAAAX3EM3AAAAtFBMVEUAAAA9jPA9jfCH3v9OoP+G3v+A1f89i/CG3/8+jO+G3v+G3v+G3v+G3v+G3v8+jO8caOcfbOgib+kkcuk6ie4reuspd+ondOqC2v48i+82he00gu0xgOx+1v170/150Pw4h+4wfuwufOs/ke+A2P52zfxzyvtwxvprwflovfhluvhgtPdQovNGl/FDlPBuw/pjt/dcsPZarfVXq/VVqPRSpfNImvFyyPtdsvZNoPJMnvJKnfJqYyi/AAAADnRSTlMA31dWBOEGq6qMidvZk78VRvIAAAK3SURBVHja7NfZToNAGIbhoWAXTRgXxLKoQN03drrd/3350YkemDRhGgpM/J9D1oMvbwhsZ6xPT8z+zHce4LZ2V7uvPcITLJfPEMfxC7zCGyRJ8g6rVZqmWZbleV4URVmWH7BebzbbbVVVn/AFC+CcO45lWUHggud5vu+HYRhF0TXYtRu4ql0KFz/O9xLncS3uwt22jWdFURji4XiF6wZBYIEDvIGFNhkZ7Jd+ZvZnTsv8pY2YYJyaUv5lM3vGwfH2l4GZCEduGWrmyM0IMwa6KYWaOXYzwoixsdT3n5rppBnQDMloqJlOmhHZTM3mqJmumoEJo/+ZQTbDucbMxqiZDpsBiWmomQObUWwaamaw06ixTBvNKDYNNTPYadRYpo1mFJuGmhnsNGos00Yzik1DzQx2GjWW6b2ZBtNQM4c2o9o0aizzzT4dnAAAwkAQ7L9r/5oo5OMebA3DAM48aTwzPZNGkyGDOPOg8cz0TBpNhgzkzJXGM9MzaTQZMpgzFxrPTM+k0WTIgM60NJ6ZnkmjyZBBnWloPPP/TEPjmf9nShrPEM6UNJ4hnCloPMM4U9B4hnHmoPEM5cxB4xnKmY3GM5wzG41nVnv3csMgEARBdDDIP9ma/LOlQasVZFCH6hRK79wcM7c0miGZuaXRDMnMJY1mWGYuaTTDMjPTaIZmZqbRDM3MSKMZnpmRRjM8M2cazRDNJI1mmGaSRjNMM0mjGaaZpNEM00zSaIZpJmk0wzSTNJphmkkazTDNJI1mmGaSRjNMM0mjGaaZpNEM00zSaIZpJmk0wzSTNJphmkkazUDLdGkGWqZLM9AyXZqBlunSDLRMl2agZbp+mmGWWeqtGWSZftWqGWSZfuTGTjPEMsuzatUMsEzQZF/N8Mp86tj21wyuzDbvuTVDKjPuueepvWYYZeap/Q6nX81wpsyQSAAAAABJRU5ErkJggg==);
  text-align: center;
  line-height: 1.06667rem;
  background-size: 100%;
  margin: 0.10667rem auto;
  font-size: 0.42667rem;
  color: #fff;
}

#InvitationLink .inviteCode {
  height: 9.33333rem;
  width: 87.5%;
  position: absolute;
  top: 3.78667rem;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0 auto;
  z-index: 6666;
}

.textcenter,
.tiemselepop .toptitle,
.tiemselepop .toptitle div {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.tiemselepop {
  height: 100%;
  padding-bottom: 1.33333rem;
  box-sizing: border-box;
}

.tiemselepop,
.tiemselepop .toptitle {
  float: left;
  width: 100%;
  background: #fff;
}

.tiemselepop .toptitle {
  height: 1.30667rem;
  border-bottom: 0.02667rem solid #f4f4f4;
  font-size: 0.45333rem;
  color: #424653;
  font-weight: 600;
  position: relative;
}

.tiemselepop .toptitle img {
  float: left;
  width: 0.26667rem;
  height: 0.48rem;
  position: absolute;
  left: 0.48rem;
}

.tiemselepop .toptitle div {
  font-weight: 400;
  font-size: 0.37333rem;
  float: right;
  width: 2.4rem;
  height: 1.30667rem;
  position: absolute;
  top: 0;
  right: 0;
}

.tiemselepop .detail {
  width: 100%;
}

#DetailRecord {
  height: 100%;
  background-color: #f5f6fd;
}

#DetailRecord .textcenter,
#DetailRecord .toptitle {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#DetailRecord .toptitle {
  width: 100%;
  height: 1.17333rem;
  background-color: #fff;
  font-size: 0.48rem;
  color: #0b1028;
  font-weight: 600;
  position: relative;
}

#DetailRecord .toptitle img {
  width: 0.26667rem;
  height: 0.48rem;
  position: absolute;
  left: 0.4rem;
}

#DetailRecord .record {
  width: 87.5%;
  margin: 0.42667rem auto;
  height: 100%;
  overflow: scroll;
  margin-bottom: 4rem;
}

#DetailRecord .record .giveNotice {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -webkit-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
  margin-bottom: 0.32rem;
}

#DetailRecord .record .giveNotice img {
  width: 0.42667rem;
  height: 0.42667rem;
  font-size: 0.32rem;
  color: #0b1028;
}

#DetailRecord .record .giveNotice .van-notice-bar {
  background-color: #f5f6fd !important;
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
  color: #0b1028;
  padding: 0;
  height: 0.37333rem;
}

#DetailRecord .record .detail_ban {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
}

#DetailRecord .record .detail_ban .detail_img {
  height: 4rem;
  width: 100%;
  margin-bottom: 0.26667rem;
  border-radius: 0.8rem;
}

#DetailRecord .record .detail_ban .detail_img .record_two {
  height: 4rem;
  width: 100%;
  border-radius: 0.4rem;
}

#xiajixq .contentbox .contentboxinner .detailinfo .rtdivdt {
  height: 1.33333rem;
  border-radius: 50%;
}

#xiajixq .contentbox .contentboxinner .detailinfo .rtdivdt img {
  border-radius: 50%;
}

.van-tabs__line {
  width: 1.6rem;
}

#defitscont .collebox .showdetbox .showdetdiv div,
#defitscont .contentbox .contentboxinner .nonemoretex,
#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .lineboxdiv > div,
#defitscont .contentbox .contentboxinner .yxdivboxasd div,
#defitscont .toptitle,
.textcenter {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#defitscont .collebox .lvtitle,
#defitscont .contentbox .contentboxinner .yxdivbox,
#defitscont .contentbox .contentboxinner .yxdivbox .selediv,
.textleft {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#defitscont .contentbox .contentboxinner .yxdivboxasd,
#defitscont .contentbox .contentboxinner .yxdivbox span,
.textright {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#defitscont {
  background: #f5f7fb;
}

#defitscont .contentbox .contentboxinner {
  padding-top: 0.26667rem;
  padding-left: 0 !important;
  padding-right: 0 !important;
}

#defitscont .contentbox .contentboxinner .cashGift,
#defitscont .contentbox .contentboxinner .friendList,
#defitscont .contentbox .contentboxinner .rtfixedboxinner {
  width: 10rem !important;
}

#defitscont .contentbox .contentboxinner .yxdivbox {
  height: 0.93333rem;
  margin-top: 0.26667rem;
}

#defitscont .contentbox .contentboxinner .yxdivbox span {
  float: left;
  width: 1.73333rem;
  height: 0.93333rem;
  box-sizing: border-box;
  padding-right: 0.16rem;
}

#defitscont .contentbox .contentboxinner .yxdivbox .selediv {
  float: left;
  width: 4rem;
  height: 1.06667rem;
  background: #f5f6fa;
  padding-left: 0.4rem;
  position: relative;
  font-weight: Medium;
  color: #30333e;
  font-size: 0.34667rem;
  outline: none;
  font-family: DIN-Medium;
}

#defitscont .contentbox .contentboxinner .yxdivbox .selediv img {
  width: 0.26667rem;
  height: 0.16rem;
  position: absolute;
  right: 0.4rem;
}

#defitscont .contentbox .contentboxinner .yxdivbox font {
  margin: 0 0.24rem;
  font-weight: 500;
  color: #30333e;
}

#defitscont .contentbox .contentboxinner .yxdivbox .tiemselediv {
  float: none;
}

#defitscont .contentbox .contentboxinner .yxdivTime {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -webkit-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
  -webkit-justify-content: space-around;
  -ms-flex-pack: distribute;
  justify-content: space-around;
  padding: 0 0.4rem;
}

#defitscont .contentbox .contentboxinner .yxdivboxasd {
  float: right;
  width: 8.4rem;
  height: 0.93333rem;
  margin-top: 0.4rem;
  margin-bottom: 0.4rem;
  margin-right: 0.39rem;
}

#defitscont .contentbox .contentboxinner .yxdivboxasd div {
  width: 2.53333rem;
  height: 0.93333rem;
  background: #fff;
  border: 0.02667rem solid #3084ff;
  border-radius: 0.13333rem;
  font-weight: 700;
  color: #3084ff;
}

#defitscont .contentbox .contentboxinner .yxdivboxasd div:nth-child(2) {
  background: #3084ff;
  color: #fff;
  border-color: transparent;
  margin-left: 0.26667rem;
}

#defitscont .contentbox .contentboxinner .yxdivGift div:first-child {
  border: none;
  background-color: #f5f6fa;
}

#defitscont .contentbox .contentboxinner .tablebox {
  float: left;
  overflow-x: scroll;
  background: #fff;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner {
  float: left;
  position: relative;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .ltfixedbox {
  float: left;
  width: 1.86667rem;
  position: absolute;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .ltfixedbox .lineboxdiv {
  width: 1.97333rem;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .ltfixedbox .lineboxdiv div {
  width: 1.86667rem;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner #rtfixedbox {
  float: left;
  width: 100%;
  overflow-x: auto;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner #rtfixedbox .rtfixedboxinner {
  width: 10rem !important;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner #rtfixedbox .cashGift,
#defitscont .contentbox .contentboxinner .tablebox .tableboxinner #rtfixedbox .friendList {
  float: left;
  width: 10rem !important;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .lineboxdiv {
  float: left;
  width: 78%;
  background: #f5f5fd;
  border-radius: 0.13333rem;
  height: 0.93333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -webkit-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
  -webkit-justify-content: space-around;
  -ms-flex-pack: distribute;
  justify-content: space-around;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .lineboxdiv > div {
  width: 2.13333rem;
  float: left;
  height: 0.93333rem;
  font-weight: 700;
  color: #7e88ad;
  font-size: 0.26667rem !important;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .lineboxdiv > div .img {
  width: 0.18667rem;
  height: 0.32rem;
  display: inline-block;
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAYCAMAAAD9GTxlAAAAdVBMVEUAAABmo/XBwt5npvjAwt7Awd3Awt3Awd1opvdopvdnpvbAwd3Awt7Cwt5npvhmpfe6xNhgn/+lvvJVleu/v9Vopvhopvdopvhopve/wt1npvfAwd2/wt3Bw95opvdnpfdopve/wt7AwNxnqvlmofdopvfAwt3oQuuNAAAAJXRSTlMAGOX57eTTz8q/pZWKbFo/GhANBgbu5NfTvLq6p6Gbg3tUUSoeCJE9rAAAAHNJREFUGNOtzMcBgzAUBNG1ySYH52yz6r9EkMQXKoB3m8vAGM9pC6e9kFkv1d84O0i+aLxtfbiodFUUQQ3UAZ3jHyd6UmQU9r7zYEt5tHeiHKHyhPj6+QPKtUrMCqkCxsPWE9Zw1XUfsOgSpZIOThPHDbQJynoUpsrXAqYAAAAASUVORK5CYII=)
    no-repeat;
  background-size: 100% 100%;
  margin-left: 0.18667rem;
  margin-top: 0.02667rem;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .lineboxdiv > div .imgsd {
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAYCAMAAAD9GTxlAAAAaVBMVEUAAADBwt5mo/XAwd2Mq+BnpvjAwt1opvdopvfAwt1npvfAw93Awt7Cwt5npvi/wd26xNhhp//ExOtopvhopvdopfdopvdnpvdopfa/wt3Bwt5npfdopvdnpPdmpvdnqvlmofdopvfAwt1ku5v/AAAAIXRSTlMA5RjRBvnsyr+7n5SKbFpRGg4N7uTY07qnp6CDe0M8Kh69V/OOAAAAa0lEQVQY063HVwLCIBBAwaeQ3mPvZu9/SAUE9wCZv8EbjRlJZiNi5jhbyVdlCS7iXcNa+WndOkk6GEQZyHVzmo3SsKatAuWinNnrFjyz/3Yv6NOyB8A9tserw24E9uRWE03HZSktyftQTDgfau0SMwLSmJkAAAAASUVORK5CYII=)
    no-repeat;
  background-size: 100% 100%;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .lineboxdiv > div .imgnone {
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAYCAMAAAAS21dbAAAAUVBMVEUAAACenr+ZnbKYnbKZnbKZnbKYnbCSoKiZnbKYnLGZnbKanbKZnbKZnbKZnrKZnbKZnbKZnrKZnLKZnbGZnbOYnLKYm7GZnrCTnbGVlaqZnbKg/skeAAAAGnRSTlMAB/NG59FeC8q6tqSfl3vxr62OinV0XDcaGF3Mfb4AAABpSURBVBjTrc9JFoUgEEPRoCL2v7HP/hcqp+RA4dg7e7ME4rD2ROIs2biYpqXXxR4oxpATg0myZlT7LIvURQlUVCrgq/uH9xnFZ0eleez5GOzZ3vzAlh9ccVsoZiD40+uR9GRr9KZxcBAXIZ0OxUixZc0AAAAASUVORK5CYII=)
    no-repeat;
  background-size: 100% 100%;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .lineboxtext {
  background: #fff;
  height: 1.06667rem;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  border-radius: 0;
}

#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .lineboxtext div {
  font-weight: 500;
  height: 1.04rem;
  font-size: 0.26667rem !important;
  color: #30333e;
}

#defitscont .contentbox .contentboxinner .tablebox .nonedat {
  width: 10rem;
  height: 100vh;
}

#defitscont .contentbox .contentboxinner .tablebox .nonedat .nonedatImg {
  width: 6.26667rem;
  height: 2.24rem;
  margin: 2.58667rem 1.86667rem 0 1.86667rem;
  vertical-align: middle;
}

#defitscont .contentbox .contentboxinner .Friendbox .tableboxinner {
  margin-left: 0.4rem;
}

#defitscont .contentbox .contentboxinner .Friendbox .tableboxinner .ltfixedbox {
  min-width: 2rem;
}

#defitscont .contentbox .contentboxinner .Friendbox .friendList .frienddeposit,
#defitscont .contentbox .contentboxinner .Friendbox .friendList .lineboxtext {
  margin-left: 1.86667rem;
}

#defitscont .contentbox .contentboxinner .nonemoretex {
  width: 9.4rem;
  height: 1.30667rem;
  color: #fff;
  font-size: 0.32rem !important;
  font-weight: 500;
  color: #7e88ad;
}

#defitscont .contentbox .contentboxinner .topnoboard {
  float: left;
  width: 9.2rem;
  background: #fff;
  border-radius: 0.13333rem;
  margin-top: 0.26667rem;
  padding-top: 0.13333rem;
}

#defitscont .collebox .showdetbox .showdetdiv div,
#defitscont .contentbox .contentboxinner .nonemoretex,
#defitscont .contentbox .contentboxinner .tablebox .tableboxinner .lineboxdiv > div,
#defitscont .contentbox .contentboxinner .yxdivboxasd div,
#defitscont .textcenter,
#defitscont .toptitle {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#defitscont .toptitle {
  width: 100%;
  height: 1.17333rem;
  background-color: #fff;
  font-size: 0.48rem;
  color: #0b1028;
  font-weight: 600;
  position: relative;
  border-bottom: 0.02667rem solid #e0deea;
}

#defitscont .toptitle img {
  width: 0.26667rem;
  height: 0.48rem;
  position: absolute;
  left: 0.4rem;
}

#defitscont .collebox {
  padding: 0 !important;
}

#defitscont .collebox .lvtitle {
  width: 94.7% !important;
  height: 1.28rem;
  margin-left: 0.26667rem !important;
}

#defitscont .collebox .lvtitle .ngblue {
  right: 0;
}

#defitscont .collebox .withSoild {
  margin-left: 0.53333rem;
  height: 1.65333rem;
}

#defitscont .collebox .withSoild .showdetdiv div {
  margin-top: 0.4rem;
}

#defitscont .collebox .monySoild {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -webkit-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
  -webkit-box-pack: space-evenly !important;
  -webkit-justify-content: space-evenly !important;
  -ms-flex-pack: space-evenly !important;
  justify-content: space-evenly !important;
  margin-left: 0.53333rem;
  height: 1.92rem;
}

#defitscont .collebox .monySoild .showdetdiv div {
  margin-top: 0.53333rem;
}

#defitscont .collebox .showdetbox {
  width: 89.4%;
}

#defitscont .collebox .showdetbox .showdetdiv div {
  color: #5d6b9d;
}

#defitscont .collebox .showdetbox .showdetdiv div:nth-child(2) {
  font-weight: 600;
  color: #0b1028;
  margin-top: 0.17333rem;
  font-style: DIN-Medium;
}

#defitscont .collebox:nth-child(2) {
  padding: 0;
}

#defitscont .colleboxac .tablebox .tableboxinner .lineboxdiv div:first-child {
  display: none !important;
}

#defitscont .colleboxac .lvtitle {
  border: none;
}

#defitscont .colleboxac .lvtitle .ngblue {
  -webkit-transform: rotate(180deg) !important;
  -ms-transform: rotate(180deg) !important;
  transform: rotate(180deg) !important;
}

#defitscont .van-overlay,
#defitscont .van-popup--bottom {
  right: 0 !important;
  left: 20rem;
  width: 10rem !important;
}

#defitscont .van-popup--bottom {
  bottom: 1.30667rem;
}

[data-v-9774ec9a] .van-toast {
  z-index: 9999 !important;
}

.index-container .spgifuss[data-v-9774ec9a] {
  position: fixed;
  bottom: 1.7rem;
  right: 0.1rem;
  width: 1.5rem;
  height: 1.5rem;
}

.index-container .hbpopclass[data-v-9774ec9a] {
  float: left;
  width: 100%;
  height: 100%;
  background: transparent;
  z-index: 200;
}

.index-container .hbpopclass .hbcontentsl[data-v-9774ec9a] {
  width: 9.86667rem;
  height: 12.56rem;
  background: url(/static/img/bgimg.a6fc96be.png) no-repeat;
  background-size: 100% 100%;
  margin: 0 auto;
  position: relative;
  top: 50%;
  -webkit-transform: translateY(-50%);
  -ms-transform: translateY(-50%);
  transform: translateY(-50%);
}

.index-container .hbpopclass .hbcontentsl .hongbaobtncont[data-v-9774ec9a] {
  float: left;
  width: 5.52rem;
  height: 7.33333rem;
  margin: 2.93333rem 0 0 2.13333rem;
  overflow-y: scroll;
}

.index-container .hbpopclass .hbcontentsl .hongbaobtncont .hongbaobtncontinner[data-v-9774ec9a] {
  float: left;
  width: 100%;
}

.index-container .hbpopclass .hbcontentsl .hongbaobtncont .hongbaobtncontinner .hbyanshi[data-v-9774ec9a] {
  float: left;
  width: 5.52rem;
  height: 2.18667rem;
  margin-top: 0.08rem;
}

.index-container .hbpopclass .hbcontentsl .hongbaobtncont .hongbaobtncontinner .hbyanshiylq[data-v-9774ec9a] {
  float: left;
  width: 5.46667rem;
  height: 2.18667rem;
  background: url(/static/img/ylq.9efab72b.png) no-repeat;
  background-size: 100% 100%;
  margin-top: 0.08rem;
}

.index-container .hbpopclass .hbcontentsl .xxbtn[data-v-9774ec9a] {
  float: left;
  width: 1.28rem;
  height: 1.28rem;
  margin-left: 4.26667rem;
}

.index-container .hbpopclass .dkhbsssss[data-v-9774ec9a] {
  width: 7.17333rem;
  height: 8.45333rem;
  position: relative;
  top: 50%;
  margin: 0 auto;
  -webkit-transform: translateY(-50%);
  -ms-transform: translateY(-50%);
  transform: translateY(-50%);
  background: url(/static/img/hbimg.a1d1f8b4.png) no-repeat;
  background-size: 100% 100%;
}

.index-container .hbpopclass .dkhbsssss .icoimg[data-v-9774ec9a] {
  float: left;
  width: 0.85333rem;
  height: 0.85333rem;
  margin: 1.12rem 0 0 5.22667rem;
}

.index-container .hbpopclass .dkhbsssss .hbjinecont[data-v-9774ec9a] {
  float: left;
  width: 100%;
  margin-top: 1.17333rem;
}

.index-container .hbpopclass .dkhbsssss .hbjinecont .hbtitle[data-v-9774ec9a] {
  height: 0.32rem;
  font-size: 0.32rem;
  color: #fff;
}

.index-container .hbpopclass .dkhbsssss .hbjinecont .hbtitle[data-v-9774ec9a],
.index-container .hbpopclass .dkhbsssss .hbjinecont .qbgsss[data-v-9774ec9a] {
  float: left;
  width: 100%;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.index-container .hbpopclass .dkhbsssss .hbjinecont .qbgsss[data-v-9774ec9a] {
  height: 0.77333rem;
  font-size: 1.01333rem;
  font-weight: 600;
  color: #ffe9ac;
  margin-top: 0.24rem;
  margin-bottom: 0.16rem;
}

.index-container .hbpopclass .dkhbsssss .hbjinecont .textcmnetdss[data-v-9774ec9a] {
  float: left;
  width: 100%;
  font-size: 0.32rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #fff;
  line-height: 0.42667rem;
  text-align: center;
  margin-top: 0.66667rem;
}

.index-container .hbpopclass .dkhbsssss .hbbbtn[data-v-9774ec9a] {
  float: left;
  position: absolute;
  width: 3.33333rem;
  height: 1.12rem;
  bottom: 1.65333rem;
  left: 1.92rem;
  background: url(data:image/png;base64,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)
    no-repeat;
  background-size: 100% 100%;
}

.index-container .warpper[data-v-9774ec9a] {
  background: #fff;
}

.index-container .warpper .bottom-taps[data-v-9774ec9a] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  position: fixed;
  height: 1.30667rem;
  bottom: 0;
  border-top: 0.02667rem solid #fff;
  box-shadow: 0 0 0.53333rem 0 rgba(102, 118, 165, 0.15);
  width: 100%;
  background: #fff;
  padding-top: 0.13333rem;
  border-radius: 0.26667rem 0.26667rem 0 0;
  -webkit-box-pack: space-evenly;
  -webkit-justify-content: space-evenly;
  -ms-flex-pack: space-evenly;
  justify-content: space-evenly;
}

.index-container .warpper .bottom-taps .van-swipe__track[data-v-9774ec9a] {
  background-color: #f5f6fd !important;
}

.index-container .warpper .bottom-taps .bottom-taps-list[data-v-9774ec9a] {
  width: 25%;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  color: #6b7db2;
}

.index-container .warpper .bottom-taps .bottom-taps-list img[data-v-9774ec9a] {
  width: 0.58667rem;
}

.index-container .warpper .bottom-taps .bottom-taps-list p[data-v-9774ec9a] {
  line-height: 0.58667rem;
  height: 0.58667rem;
  margin: 0 0;
}

.index-container .warpper .bottom-taps .tapsactive[data-v-9774ec9a] {
  color: #2385ff;
}

.readnums[data-v-9774ec9a] {
  margin-right: 0.26667rem;
  background: #f81b1b;
  padding: 0.02667rem 0.13333rem;
  color: #fff;
  border-radius: 0.26667rem;
  position: absolute;
  margin-left: 0.26667rem;
}

.qrcode-container[data-v-9774ec9a] {
  position: absolute;
  z-index: 3000;
  left: 0.64rem;
  right: 0.64rem;
  bottom: 6.4rem;
  text-align: center;
}

.qrcode-container .invite-code[data-v-9774ec9a] {
  height: auto;
  min-height: 8.53333rem;
  width: 100%;
  object-fit: contain;
}

.qrcode-container .qrcode-canvas[data-v-9774ec9a] {
  position: absolute;
  right: 0.32rem;
  bottom: 0.32rem;
}

.qrcode-container .qrcode-img[data-v-9774ec9a] {
  width: 2.56rem;
  height: 2.56rem;
  position: absolute;
  right: 0.32rem;
  bottom: 0.32rem;
}

#InvitationLink {
  height: 100%;
  overflow: scroll;
  background-color: #f5f6fd;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  padding-bottom: 2.66667rem;
}

#InvitationLink,
#InvitationLink .textcenter,
#InvitationLink .toptitle {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}

#InvitationLink .textcenter,
#InvitationLink .toptitle {
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#InvitationLink .toptitle {
  width: 100%;
  height: 1.17333rem;
  background-color: #fff;
  font-size: 0.48rem;
  color: #0b1028;
  font-weight: 600;
  position: relative;
}

#InvitationLink .toptitle img {
  width: 0.26667rem;
  height: 0.48rem;
  position: absolute;
  left: 0.4rem;
}

#InvitationLink .banner {
  position: relative;
  width: 9.46667rem;
  height: 2.53333rem;
  background-image: url(/static/img/bg-1.19dde362.png);
  background-size: 100%;
  margin: 10 auto;
  font-size: 0.37333rem;
  color: #0b1028;
}

#InvitationLink .banner .banner-title {
  position: absolute;
  top: 0.54667rem;
  left: 0.57333rem;
}

#InvitationLink .banner .banner-title img {
  width: 0.29333rem;
  height: 0.29333rem;
}

#InvitationLink .banner .banner-count {
  position: absolute;
  top: 1.30667rem;
  left: 0.57333rem;
  color: #3084ff;
  font-size: 0.8rem;
  font-weight: 700;
}

#InvitationLink .content {
  background: #fff;
  padding: 0 0.38667rem;
}

#InvitationLink .content .line-item {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  border-bottom: 0.02667rem solid #d7ddeb;
}

#InvitationLink .content .line-item .item {
  width: 50%;
  padding: 0.48rem 0;
}

#InvitationLink .content .line-item .item .title {
  font-size: 0.32rem;
  color: #5d6b9d;
  margin-bottom: 0.10667rem;
}

#InvitationLink .content .line-item .item .count {
  font-size: 0.42667rem;
  color: #0b1028;
}

#InvitationLink .content .line-item .item-center {
  width: 0.01333rem;
  height: 1.06667rem;
  background: #d7ddeb;
}

#InvitationLink .content .line-item .item-right {
  padding-left: 0.38667rem;
}

.toptitle[data-v-6eb29ad0] {
  float: left;
  width: 100%;
  height: 1.17333rem;
  border-bottom: 0.02667rem solid #f4f4f4;
  font-size: 0.45333rem;
  color: #424653;
  background: #fff;
  font-weight: 600;
  position: relative;
  z-index: 100;
}

.toptitle img[data-v-6eb29ad0] {
  float: left;
  width: 0.26667rem;
  height: 0.48rem;
  position: absolute;
  left: 0.48rem;
}

.toptitle div[data-v-6eb29ad0] {
  font-weight: 400;
  font-size: 0.37333rem;
  float: right;
  width: 2.4rem;
  height: 1.30667rem;
  position: absolute;
  top: 0;
  right: 0;
}

.pitsbox[data-v-6eb29ad0] {
  position: relative;
}

.triangle[data-v-6eb29ad0] {
  position: absolute;
  bottom: -0.16rem;
  right: 0.24rem;
  width: 0;
  height: 0;
  border-left: 0.26667rem solid transparent;
  border-right: 0.26667rem solid transparent;
  border-top: 0.26667rem solid #5e6da3;
}

.pits[data-v-6eb29ad0] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  position: absolute;
  right: -0.26667rem;
  top: -0.8rem;
  width: 5.33333rem;
  height: 0.53333rem;
  line-height: 0.53333rem;
  padding: 0 0.21333rem;
  border-radius: 0.16rem;
  background-color: #5e6da3;
  color: #fff;
}

.pitsicon[data-v-6eb29ad0] {
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAAXNSR0IArs4c6QAABG5JREFUWEe9mGtsFFUUx/9nZ9tufTQx0k+CKJhUiF/AGBFpCEp8ANtpMK1WUai7W6pBko2S7hKjo9HuFE2qQkptZ8HwKA9j3AcSDTY1UvGRCCaC1ZhqakqiSKNZQLpsd465+2h229LdmQHm0yRz/r/7n7n3nnvOEAxeTZs+nsuS9LBOXE2MKhDNBnNFCkMUg85/sA0/g/GVPWn77P23nL8aGYKKCa6rOyhVzCl9HEQbCbi3GM14DNF3DO6QRv7s6epanyikLWjI4wstZ9A2AFWFYNM+Jwyyzt5gW210urjLGlqn9Dnso7F3ATRZMjJZvLfUEW/uUOrPT8Wd0lCj/3ClxIlPANxzhc1kcHzSLkmPdL7pPD2RP8lQxsxRy1NU8E14CHpyibblseHc0DxDXu/B8lhZWZ/hhVtw8MsG/FjqiC/Onb48Qx5/pJOZ15vgjwI4BqAaQIlB/R5NlZ/OasYNuTZHHyRd/9wgTOSeHntizNv59uozGcYhAA4jHCJydgdqhA4pQ4qi2IZHF54EeJ4hEBD71xGv/FCpv5TVeXzhUwzMN8IB8NtMR0WVoiwbSxnytISfYMI+gxARfuHGeLyyvb3+YpoTWsxEYkPYDLOY12pttbtShty+cD+A+w1DhIC5l8h2hMG3AVgLoNwMh4Fvg6q8iNwvR27HGA9mp88M7EppiJJV5PGFmxnYbhH6DwHHGFhpicO8gdy+8B4AT5kHURQ29mit8l+ultArRPSaaRZRjzB0HMACE5AEg1uCqvwOQCz0jf7QfInplAlWWsL4QRg6C+Bmg5Bh6FSnban5Jlfn9ocawbTDICs3fEQYigMoNQIhote7A07F1RJeJZVLvV2K8z+hd/lCOwm0zghrQmzclCEA58AYBGGGpsqzslC3LzwE4FarhsxMWXrKCfuDAblB3DdtjizUdf7eghkhPWtlUYOBF4KqLKpJkVwVAK9aNHTC0rZn4NGgKn+aMSRK01UWDe21khj5EiUrdwVWj4g66lxZ2QgI/cS4xcThml4CzM1Wjo5fNFW+M727wncQ+G5NrT3gbgmvAWG3iS/FsNPc7OH6Zaa4KppD4N3dau0zeXnIF2kAuAvADUWDMoEM9AdVuTpTfkTqmfiAQcg+TZWfzKRYcvmja4hZdCk3GeSkwonR0N0m77dSoMXB8BLRGQa/BGCRGSNpDQ3MdBy/S1EUfbyEdfsiDwDcax5qXsk22/JgqzM1dl6R7/aHO8B4zjzahJKwXQvIz2eVeYZEtyqNxr64Vm2QqBKvu1CydOvWFeI8TU/exHfKNIpi16W29NW7aCBJ9qU7Ayv+zh1jyla66cXoDL1EP3y1WmnxZRKUXCmS6sQXvuY/GwjYlnBUbPpAWSaay0lXwd8xovmz6fp7Zo+DnLXxU9KGDTta5b7plkFBQ0IsGsnTFxeI5LkRoPuMrSv+mkHtsxwnPhJ5ppC2KEO5kGd9h+ZISD7EwBIw5oEwG8D1mZjzAA0BPADQUdhxRHuj5vdCJnKf/w+146qW0RmFIgAAAABJRU5ErkJggg==)
    50% no-repeat;
  background-size: 210%;
  margin-left: 0.05333rem;
  width: 0.34667rem;
  height: 0.34667rem;
  display: inline-block;
  background-size: cover;
}

#defitscont .collebox .showdetbox .showdetdiv div[data-v-6eb29ad0],
.tablebox .tableboxinner .lineboxdiv > div[data-v-6eb29ad0],
.textcenter[data-v-6eb29ad0],
.toptitle[data-v-6eb29ad0],
.toptitle div[data-v-6eb29ad0],
.yxdivboxasd .chaxunbtn[data-v-6eb29ad0],
.yxdivboxasd div[data-v-6eb29ad0] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#defitscont .collebox .lvtitle[data-v-6eb29ad0],
.textleft[data-v-6eb29ad0],
.yxdivbox .selediv[data-v-6eb29ad0] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.textright[data-v-6eb29ad0],
.yxdivboxasd[data-v-6eb29ad0] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.memberpop[data-v-6eb29ad0] {
  width: 100%;
  height: 100%;
}

#defitscont[data-v-6eb29ad0] {
  float: left;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  background: #f5f6fa;
}

#defitscont .contentbox[data-v-6eb29ad0] {
  width: 100%;
  height: calc(100% - 2.66667rem);
  overflow-y: scroll;
}

#defitscont .contentbox .contentboxinner[data-v-6eb29ad0] {
  padding-bottom: 1.33333rem;
}

#defitscont .contentbox .contentboxinner .rtfixedboxinner[data-v-6eb29ad0] {
  width: 21.86667rem;
}

#defitscont .collebox[data-v-6eb29ad0] {
  float: left;
  width: 100%;
  background: #fff;
  border-radius: 0.13333rem;
}

#defitscont .collebox .lvtitle[data-v-6eb29ad0] {
  float: left;
  width: 9.2rem;
  margin-left: 0.4rem;
  height: 1.33333rem;
  font-weight: 700;
  color: #30333e;
  font-size: 0.37333rem;
  position: relative;
}

#defitscont .collebox .lvtitle div[data-v-6eb29ad0] {
  width: 0.10667rem;
  height: 0.42667rem;
  background: -webkit-linear-gradient(left, #25deff, #0084ff);
  background: linear-gradient(90deg, #25deff, #0084ff);
  float: left;
  margin: 0 0.21333rem 0 0;
}

#defitscont .collebox .lvtitle img[data-v-6eb29ad0] {
  width: 0.26667rem;
  height: 0.16rem;
  position: absolute;
  right: 0;
  -webkit-transition: all 0.15s linear;
  transition: all 0.15s linear;
  -webkit-transform: rotate(0deg);
  -ms-transform: rotate(0deg);
  transform: rotate(0deg);
}

#defitscont .collebox .showdetbox[data-v-6eb29ad0] {
  float: left;
  width: 9.2rem;
  margin-left: 0.4rem;
  height: 1.73333rem;
  border-bottom: 0.02667rem solid #c6c6ca;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}

#defitscont .collebox .showdetbox[data-v-6eb29ad0]:last-child {
  border: none;
}

#defitscont .collebox .showdetbox .showdetdiv[data-v-6eb29ad0] {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
}

#defitscont .collebox .showdetbox .showdetdiv div[data-v-6eb29ad0] {
  width: 100%;
  height: 0.32rem;
  font-size: 0.32rem;
  font-weight: 500;
  color: #5d6b9d;
  margin-top: 0.42667rem;
}

#defitscont .collebox .showdetbox .showdetdiv div[data-v-6eb29ad0]:nth-child(2) {
  color: #0b1028;
  font-weight: 500;
  margin-top: 0.24rem;
  font-size: 0.42667rem;
}

#defitscont .collebox[data-v-6eb29ad0]:nth-child(2) {
  background: #fff;
  overflow: hidden;
  min-height: 100%;
}

#defitscont .colleboxac[data-v-6eb29ad0] {
  height: 1.30667rem;
  overflow: hidden;
}

#defitscont .colleboxac[data-v-6eb29ad0]:nth-child(2) {
  min-height: 1.30667rem;
}

#defitscont .colleboxac .lvtitle img[data-v-6eb29ad0] {
  -webkit-transform: rotate(180deg);
  -ms-transform: rotate(180deg);
  transform: rotate(180deg);
}

#defitscont .bottom[data-v-6eb29ad0] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  width: 100%;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  padding: 0 0.26667rem;
}

.yxdivbox[data-v-6eb29ad0] {
  width: 94vw !important;
  display: -webkit-box !important;
  display: -webkit-flex !important;
  display: -ms-flexbox !important;
  display: flex !important;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.yxdivbox input[data-v-6eb29ad0] {
  margin-left: 0.26667rem;
  width: 80% !important;
  border: none;
  border-radius: 0.26667rem;
}

.yxdivbox .timer[data-v-6eb29ad0] {
  width: 80%;
  margin-left: 0.21333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.yxdivbox .timer .selediv[data-v-6eb29ad0] {
  border-radius: 0.26667rem;
}

.tablebox[data-v-6eb29ad0] {
  width: 100% !important;
  overflow: hidden !important;
}

.tablebox .tableboxinner[data-v-6eb29ad0] {
  width: 100vw !important;
}

.tablebox .ltfixedbox[data-v-6eb29ad0] {
  width: 1.86667rem !important;
}

.tablebox .ltfixedbox .lineboxdiv[data-v-6eb29ad0] {
  width: 100% !important;
}

.rtfixedbox[data-v-6eb29ad0] {
  margin-left: 1.86667rem;
  width: calc(100% - 1.86667rem);
  overflow-x: scroll;
  padding-right: 0.26667rem;
}

.rtfixedbox .lineboxdiv[data-v-6eb29ad0] {
  width: 100% !important;
}

.rtfixedbox .lineboxdiv div[data-v-6eb29ad0] {
  width: 2.98667rem !important;
  -webkit-box-orient: horizontal !important;
  -webkit-box-direction: normal !important;
  -webkit-flex-direction: row !important;
  -ms-flex-direction: row !important;
  flex-direction: row !important;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-flex-shrink: 0;
  -ms-flex-negative: 0;
  flex-shrink: 0;
  background-color: #98afec;
}

.rtfixedbox .lineboxtext div[data-v-6eb29ad0] {
  background-color: #fff;
  border-bottom: 0.02667rem solid #eee;
}

.nonedat[data-v-6eb29ad0] {
  width: 100% !important;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
}

.nonedat img[data-v-6eb29ad0] {
  margin-top: 0.53333rem;
}

#defitscont .ng_poker_pop[data-v-6eb29ad0] {
  left: 100vw;
  width: 100vw;
}

#defitscont[data-v-6eb29ad0] .van-overlay {
  left: 100vw !important;
}

.yxdivboxasd[data-v-6eb29ad0] {
  float: left;
  width: 9.2rem;
  height: 0.93333rem;
  margin-left: 0.4rem;
  margin-top: 0.4rem;
  margin-bottom: 0.4rem;
}

.yxdivboxasd div[data-v-6eb29ad0] {
  width: 2.53333rem;
  height: 0.93333rem;
  background: #fff;
  border: 0.02667rem solid #d9ddeb;
  border-radius: 0.13333rem;
  font-weight: 700;
  color: #373c4a;
}

.yxdivboxasd .chaxunbtn[data-v-6eb29ad0] {
  float: left;
  width: 2.53333rem;
  height: 0.93333rem;
  background: -webkit-linear-gradient(left, #23bffc, #198bf9);
  background: linear-gradient(90deg, #23bffc, #198bf9);
  border-radius: 0.13333rem;
  font-weight: 700;
  color: #fff;
  font-size: 0.37333rem;
  margin-left: 0.26667rem;
}

.yxdivbox[data-v-6eb29ad0] {
  margin: 0.26667rem 0.4rem;
}

.yxdivbox .selediv[data-v-6eb29ad0] {
  float: left;
  width: 100%;
  height: 1.06667rem;
  background: #f5f6fa;
  border-radius: 0.26667rem;
  border: none;
  padding-left: 0.4rem;
  position: relative;
  font-weight: 500;
  color: #30333e;
  font-size: 0.34667rem;
  outline: none;
}

.yxdivbox .selediv img[data-v-6eb29ad0] {
  width: 0.24rem;
  height: 0.13333rem;
  position: absolute;
  right: 0.29333rem;
  -webkit-transform: rotate(180deg);
  -ms-transform: rotate(180deg);
  transform: rotate(180deg);
}

.tiemselediv[data-v-6eb29ad0] {
  width: 4rem;
  float: none;
}

.tablebox[data-v-6eb29ad0] {
  float: left;
  width: 100%;
  overflow-x: scroll;
  background: #fff;
}

.tablebox .tableboxinner[data-v-6eb29ad0] {
  float: left;
  width: 100% !important;
  position: relative;
}

.tablebox .tableboxinner .ltfixedbox[data-v-6eb29ad0] {
  float: left;
  width: 1.86667rem;
  position: absolute;
}

.tablebox .tableboxinner .ltfixedbox .lineboxdiv[data-v-6eb29ad0] {
  width: 1.97333rem;
}

.tablebox .tableboxinner .ltfixedbox .lineboxdiv div[data-v-6eb29ad0] {
  width: 1.86667rem;
}

.tablebox .tableboxinner .rtfixedbox[data-v-6eb29ad0] {
  float: left;
  width: 8.13333rem;
  overflow-x: auto;
  margin-left: 1.86667rem;
}

.tablebox .tableboxinner .rtfixedbox .rtfixedboxinner[data-v-6eb29ad0] {
  float: left;
  width: 1056;
}

.tablebox .tableboxinner .lineboxdiv[data-v-6eb29ad0] {
  float: left;
  width: 100%;
  background: #98afec;
  height: 0.8rem;
}

.tablebox .tableboxinner .lineboxdiv > div[data-v-6eb29ad0] {
  float: left;
  width: 3.52rem;
  height: 0.8rem;
  font-weight: 500;
  color: #fff;
  font-size: 0.32rem;
}

.tablebox .tableboxinner .lineboxdiv > div .img[data-v-6eb29ad0] {
  width: 0.18667rem;
  height: 0.32rem;
  display: inline-block;
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAYCAYAAADKx8xXAAABxUlEQVQ4T+WUP2gTcRTHv+/ypz1NCh10qGAxUHBwcMh4HAHRiA5dFIuxkhaJGdStLlJwyKRjFTxcNMiZsQ7Gf5Vcz9DFxVEQD4TQQYORSLikMffkrknMn0u4zD5+y3vv+/n9fvze7z2Ci6WemkeFAL0BuFpvTMefrNCvQRkNBlZfcDhYq+8AONHOad/KpbOvbi00erV9YErhAIXrLwk43Sti8DPl8oHlkWBaNR8DuOZ2fWZklIS43sl1T0yr5h0AGTfIjrG9GEklIWZt3wGvP29cIrZUAMIocB+mPVh8TrkivqeUakoCsAVgahz0L0cV9pNEadUsATjiDWqrGB9tsAAgNhnIOcJdFpLztcNBPw3V1G0zga3Wo6vh757Ebhv8F6C2/fUhgEUib6/KtgGbpOnGT4BnJ6ojUKaCblwgcA6AzyPcgsUXnXLounHDAm94AQXQTVmOPOjWUdONewCvjYfpfkyO3O62ldMyzKR9MFQCllx/ClFWlo4liYj7QNvJ579MiSHBHh2n+mDGu9DByvloNNocmgCdQLH4I/ynVdVBOOnEGJ/8vhlZkg79HjlzOom3xc9zQSvw2ml5XzN+Rjq+O3j9v6KblK2zZiqwAAAAAElFTkSuQmCC)
    no-repeat;
  background-size: 100% 100%;
  margin-left: 0.18667rem;
  margin-top: 0.02667rem;
}

.tablebox .tableboxinner .lineboxdiv > div .imgsd[data-v-6eb29ad0] {
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAYCAYAAADKx8xXAAABxklEQVQ4T9WUPUgjYRCG39nEeFFjIWhxB3cQECwsLFIuawr/0EYE8VBPooim8K7TRgQLKy21cLFRkVWuOQRPxTvPuIZrbCwFMSCIhT/4h2yiZkd21RiTNWxKp9v3e59vhpn5lmARa+Hdj654zioAunXc1daIZUepNkoVwuETz338SgWhwjxj7DgdhZIoFl8ne1+By8t7uXkFwhKAqlcXMv4U5J83+Hy+u2c9ATIzhbYiCgFfrcon0Eyl5A2kgSE1MgpwvxX0otGYX/IOGN9mRlWN9Ong8czQ46kA+i5J3gn6t7nfJBB+AnDYAQHEoXMzhdT9MwBFNqEnG5/Q5lZkgnVuJKK00VhdxkYQ/7Jltu5ydjUm3O8q4zALgS83JS6nva4KrMcnOzzHFFS0DQD+rHrEvGCAhwA+ZQdim3oUTRSAvwBy7cF0zk4SzXH0zsdaiHXF3OEMwaBb6Fwvt7vXE3MMKtoggJG3ODb+BYyA3OaeTTyrZ3NQ0aYAdFvvKEbkNvdQ2kM2hB6Zc8gT/U1AdTLM4Dm5Ne9bspa2cl2L7HHdRP8DKH8yhg5OD+tWfpTGMoJm5hnts+DEGgiX0diH2ulOukgt/wFz1ZSqgpmbTwAAAABJRU5ErkJggg==)
    no-repeat;
  background-size: 100% 100%;
}

.tablebox .tableboxinner .lineboxdiv > div .imgnone[data-v-6eb29ad0] {
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAYCAMAAAAS21dbAAAAilBMVEUAAAD///+qqqqZmZmSkrafn7+LoqKdnbGVlaqTnbGZnrCYm7GZnbOYn7OYm7GYnbCYnLKZnbOZnrKZnbGZnLKYnLKZnbKYnbKanbKZnbKanbKZnrKZnbKZnLGZnbKYnbGYnLGZnbKZnLGZnbGZnbOZnbKZnbKZnbKZnbKZnbKZnbKZnbKZnbKZnbJ2D4lVAAAALXRSTlMAAQMFBwgLDRgaN0VGSlxedHV7io6VmZ6foqatr7S2uLrKz9LS5OXq8fP5/f5l/LEEAAAAeklEQVQYGa3BhwGCMABFwYcIFlQUexe7mL//ekIIZQDvsAa3e59G7yqlIRX/otyxg7OWtaKUyEkoxEaOiYEoUy2L4KWWJxyMambP/3WDBnBSS+rxUMs7YPhRLRsB40zOd0IhNipNKc1kzakslNt6VLyddPZp+MtNiPUDcz4a85MLzYEAAAAASUVORK5CYII=)
    no-repeat;
  background-size: 100% 100%;
}

.tablebox .tableboxinner .lineboxtext[data-v-6eb29ad0] {
  background: #fff;
  height: 0.8rem;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  border-radius: 0;
}

.tablebox .tableboxinner .lineboxtext div[data-v-6eb29ad0] {
  font-weight: 500;
  height: 0.8rem;
  color: #30333e;
}

.tablebox .tableboxinner .lineboxtext .check[data-v-6eb29ad0] {
  color: #198bf9;
}

.nonemoretex[data-v-6eb29ad0] {
  line-height: 1.06667rem;
  width: 100%;
  text-align: center;
  margin-bottom: 0.8rem;
}

.textcenter[data-v-3ec249bd],
.toptitle[data-v-3ec249bd] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.toptitle[data-v-3ec249bd] {
  width: 100%;
  height: 1.17333rem;
  background-color: #fff;
  font-size: 0.48rem;
  color: #0b1028;
  font-weight: 600;
  position: relative;
}

.toptitle img[data-v-3ec249bd] {
  width: 0.26667rem;
  height: 0.48rem;
  position: absolute;
  left: 0.4rem;
}

#ng_poker_record[data-v-3ec249bd] {
  height: 100%;
  background: #f4f4f4;
}

#ng_poker_record .content[data-v-3ec249bd] {
  width: 100%;
  height: calc(100% - 2.66667rem);
  overflow-y: scroll;
}

#ng_poker_record .content img[data-v-3ec249bd] {
  width: 100%;
}

.textcenter[data-v-64773ba1],
.toptitle[data-v-64773ba1] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.toptitle[data-v-64773ba1] {
  width: 100%;
  height: 1.17333rem;
  background-color: #fff;
  font-size: 0.48rem;
  color: #0b1028;
  font-weight: 600;
  position: relative;
}

.toptitle img[data-v-64773ba1] {
  width: 0.26667rem;
  height: 0.48rem;
  position: absolute;
  left: 0.4rem;
}

#ng_poker_record[data-v-64773ba1] {
  height: 100%;
  background: #f4f4f4;
}

#ng_poker_record .search_part[data-v-64773ba1] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  width: 100%;
  padding: 0.53333rem 0.53333rem;
  background: #fff;
  box-sizing: border-box;
  margin-bottom: 0.16rem;
}

#ng_poker_record .search_part .search[data-v-64773ba1] {
  position: relative;
  -webkit-box-flex: 3;
  -webkit-flex: 3;
  -ms-flex: 3;
  flex: 3;
  width: 6.94667rem;
  height: 0.93333rem;
  background-color: #f5f6fa;
  border-radius: 0.10667rem;
  margin-right: 0.16rem;
}

#ng_poker_record .search_part .search input[data-v-64773ba1] {
  border: none;
  background-color: #f5f6fa;
  width: 6.94667rem;
  height: 0.93333rem;
  padding: 0 0.26667rem;
}

#ng_poker_record .search_part .search img[data-v-64773ba1] {
  position: absolute;
  right: 0.26667rem;
  top: 50%;
  -webkit-transform: translateY(-50%);
  -ms-transform: translateY(-50%);
  transform: translateY(-50%);
  width: 0.37333rem;
}

#ng_poker_record .search_part .btn[data-v-64773ba1] {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
  height: 0.93333rem;
  background-color: #3084ff;
  border-radius: 0.10667rem;
  line-height: 0.93333rem;
  text-align: center;
  color: #fff;
  font-size: 0.37333rem;
}

#ng_poker_record .content_part[data-v-64773ba1] {
  padding: 0 0.53333rem;
  background-color: #fff;
}

#ng_poker_record .content_part .content_item[data-v-64773ba1] {
  width: 100%;
  height: 1.33333rem;
  border-bottom: 0.02667rem solid #eee;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  font-size: 0.37333rem;
  color: #0b1028;
}

#ng_poker_record .content_part .content_item .item_left[data-v-64773ba1] {
  color: #5d6b9d;
}

#ng_poker_record .content_part .content_item .item_left .tip[data-v-64773ba1] {
  font-size: 0.26667rem;
  color: #ff4636;
  text-align: center;
}

.ng_poker_pop_record[data-v-64773ba1] {
  width: 100vw;
  left: 300vw;
}

.index-container .warpper[data-v-c27a3f14] {
  background: #fff;
}

.index-container .warpper .bottom-taps[data-v-c27a3f14] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  position: fixed;
  height: 1.30667rem;
  bottom: 0;
  border-top: 0.02667rem solid #fff;
  box-shadow: 0 0 0.53333rem 0 rgba(102, 118, 165, 0.15);
  width: 100%;
  background: #fff;
  padding-top: 0.13333rem;
  border-radius: 0.26667rem 0.26667rem 0 0;
  -webkit-box-pack: space-evenly;
  -webkit-justify-content: space-evenly;
  -ms-flex-pack: space-evenly;
  justify-content: space-evenly;
}

.index-container .warpper .bottom-taps .van-swipe__track[data-v-c27a3f14] {
  background-color: #f5f6fd !important;
}

.index-container .warpper .bottom-taps .bottom-taps-list[data-v-c27a3f14] {
  width: 25%;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  color: #6b7db2;
}

.index-container .warpper .bottom-taps .bottom-taps-list img[data-v-c27a3f14] {
  width: 0.58667rem;
}

.index-container .warpper .bottom-taps .bottom-taps-list p[data-v-c27a3f14] {
  line-height: 0.58667rem;
  height: 0.58667rem;
  margin: 0 0;
}

.index-container .warpper .bottom-taps .tapsactive[data-v-c27a3f14] {
  color: #2385ff;
}

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  will-change: transform;
  -webkit-transition: all 0.12s;
  transition: all 0.12s;
}

.slide-right-enter {
  opacity: 0;
  -webkit-transform: translateX(-100%);
  -ms-transform: translateX(-100%);
  transform: translateX(-100%);
}

.slide-right-leave-active {
  opacity: 0.8;
}

.slide-left-enter,
.slide-right-leave-active {
  -webkit-transform: translateX(100%);
  -ms-transform: translateX(100%);
  transform: translateX(100%);
}

.slide-left-enter {
  opacity: 0;
}

.slide-left-leave-active {
  opacity: 0.8;
  -webkit-transform: translateX(-100%);
  -ms-transform: translateX(-100%);
  transform: translateX(-100%);
}

::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

.hyplan .botdivbox .navbtn .btntext,
.hyplan .nonemoretex,
.hyplan .tablebox .tableboxinner .lineboxdiv > div,
.hyplan .tipscover .addbtn,
.hyplan .toptitle,
.hyplan .toptitle div,
.hyplan .yxdivboxasd div,
.textcenter {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.hyplan .yxdivbox,
.hyplan .yxdivbox .selediv,
.textleft {
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
}

.hyplan .yxdivbox,
.hyplan .yxdivbox .selediv,
.hyplan .yxdivboxasd,
.hyplan .yxdivbox span,
.textleft,
.textright {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.hyplan .yxdivboxasd,
.hyplan .yxdivbox span,
.textright {
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
}

.hyplan {
  float: left;
  width: 100%;
  height: 100%;
  background: #fff;
  padding-bottom: 1.33333rem;
}

.hyplan,
.hyplan div {
  box-sizing: border-box;
}

.hyplan div {
  -webkit-overflow-scrolling: touch;
}

.hyplan input {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
}

.hyplan .tipscover {
  float: left;
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 400;
  background: rgba(0, 0, 0, 0.6);
}

.hyplan .tipscover .fingerbtn {
  float: left;
  width: 3.54667rem;
  height: 2.64rem;
  position: absolute;
  right: 0.88rem;
  bottom: 4.10667rem;
}

.hyplan .tipscover .addbtn {
  float: left;
  width: 2.53333rem;
  height: 0.93333rem;
  background: rgba(241, 242, 249, 0.1);
  border: 0.02667rem solid #fff;
  font-size: 0.37333rem;
  font-weight: 700;
  color: #fff;
  position: absolute;
  right: 1.26667rem;
  bottom: 2.72rem;
  border-radius: 0.13333rem;
}

.hyplan .toptitle {
  float: left;
  width: 100%;
  height: 1.30667rem;
  border-bottom: 0.02667rem solid #f4f4f4;
  font-size: 0.45333rem;
  color: #424653;
  background: #fff;
  font-weight: 600;
  position: relative;
}

.hyplan .toptitle img {
  float: left;
  width: 0.26667rem;
  height: 0.48rem;
  position: absolute;
  left: 0.48rem;
}

.hyplan .toptitle div {
  font-weight: 400;
  font-size: 0.37333rem;
  float: right;
  width: 2.4rem;
  height: 1.30667rem;
  position: absolute;
  top: 0;
  right: 0;
}

.hyplan .contentbox {
  height: calc(100% - 1.44rem);
  overflow-y: auto;
}

.hyplan .contentbox,
.hyplan .contentbox .contentboxinner,
.hyplan .routerview {
  float: left;
  width: 100%;
}

.hyplan .routerview {
  height: 100%;
}

.hyplan .botdivbox {
  float: left;
  width: 100%;
  position: fixed;
  left: 0;
  bottom: 0;
  height: 1.30667rem;
  background: #fff;
  box-shadow: 0 0 0.26667rem 0 rgba(127, 144, 211, 0.3);
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-justify-content: space-around;
  -ms-flex-pack: distribute;
  justify-content: space-around;
}

.hyplan .botdivbox .navbtn {
  float: left;
  width: 0.64rem;
  height: 100%;
}

.hyplan .botdivbox .navbtn .img {
  float: left;
  width: 0.53333rem;
  height: 0.53333rem;
  margin: 0.21333rem 0.05333rem 0.13333rem 0.05333rem;
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAAAaVBMVEUAAACZnbKVlaOZnbKZnLKXmLCZnbKZnbKZnbKZnLGYnbKZnbKXm7CYnLOZnbKUlLOZnbKZnLKanrCZnLCWlrSZnbOYnbKZnbKYnbKXnbGYnbKWmrCXnbKYnLKanbOanbKYnbKZnbKZnbL44pfLAAAAInRSTlMA7gSZiBX5lnnmt7AeQzwH+6xENwugjdbTW1I6JKbgWldwNuK/KAAAATlJREFUOMudleuSgyAMhQOCQHV3vVStl17W93/IXTtgSsAO0/Mrhg8jZ2IAX62uL6zK2aXWLRyqFGZ9kRFlFJMqX4lyJUNuZGtEbCQYz9YDZfyVO5/WQ53OyHHCERLfSevS6vs5/HwxTYWfuVtf/POKLSf8s8tI4R7AkrR4mfucVe85X9K9CnYp+j2GcFHScJgDH6KuzaDxoQOiDtc0FCGHuqK5MLjwykOQ7+QAzG2xHCFdQQaVjSREJe1yBc7uJQ4uDtxL33oRFhb9bS89oAWui6W0vfqDawMUFGy3sKVgAZqC31v4RUENcxo4AzcpoOEAIgUU2Lhvwbz0ummh4IL95/1cHQU7/+eCu9tYT03T/D7d+A+m2uXH1AGQPFLShxSKqyNO0YZ+xAfpI200Z/LDYU+vjypyffwBoQx12mCjDQAAAAAASUVORK5CYII=);
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.hyplan .botdivbox .navbtn .btntext {
  float: left;
  width: 100%;
  height: 0.32rem;
  font-weight: 500;
  color: #6d7683;
  font-size: 0.29333rem;
}

.hyplan .botdivbox .navbtn:nth-child(2) .img {
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAAAb1BMVEUAAACZnbKWnK+ZnLGZnLOZnbKZnbKXma+UlKWYnbKZnbOYnLGZnbKZnbKZnbKZnbKZnbKYnrOYnbKZnbKZnLOZnLKZmbOZnbOanbKZnbGZnLKZnLGZnbOZnLOZnbOYnbKYnbGYnLKZmaqSpLaZnbJEYsLbAAAAJHRSTlMA+SDmie2XFgRamjit8dbSdyW4fTDMCrRJ2aOTa1BBK8G6Dw46X041AAABPElEQVQ4y5XVaZODIAwG4JeKeB9UV+322iP//zfuUSdNpI7j800HCSEQoRVt2VTGxE3ZFlh1sBEJkT3glcQZWjAuQSCL6YU4g5bmtCJPIQxHWnUcxHxyXDjyOaeKG8o5D9owZ5SofE0++f7S6Nwfu+TULvePVVuS3H89jJyvx+xdhfmrkdXr5kKpOlkAqr4T2IdaEVCQxJEXsalAR9IN7JOkDiVJlsd9VySVqEmq+AhaUmpUixfzyAtpFQxpcevTr2kMzjAP3GAQkxY1b7+aaBlIJ2Osx8xbo5Mp5ZOH4Gu1PZ2ImkBJRPxOlvCKhassYcqfnRA4cTBZgjMCZy6tPLgtAq08uHC83iXO1KnLZVxW3P1hdu9vWW74cu26rtsNYH9LwTDSqnGAkDpa4dLdjXS7Ne9v9uHvowp/Hz8R6IankTTgWAAAAABJRU5ErkJggg==);
}

.hyplan .botdivbox .navbtn:nth-child(3) .img {
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAAAYFBMVEUAAACZnbOZnbKYmrGXm66ZnbKZnbKZnbKZnLCUlKCYnbKZnbKanrCYnbKZnbKZnbKZnLGYnLGYnLKZnbOYmLOYnbOWnLCanbOZnbKanLKZnLKXnLGYnLKYnbGYm7GZnbK2PDKIAAAAH3RSTlMA+O4eFerXlzgE3q9Et3pa5oqImglVGY3NY009v6tc/jgyPQAAAT5JREFUOMuVVdm2gjAMnFboctEiKOj1Lvn/v7RUoItCYV7I4QydZBJSxFCmEpxYKSqjsIhDc6YA5+bwkVZIRgmYLN55NacP4HVC0xdawEWHvOuJFnG6BudZ3grTn5nqpupzHZRBPfrCc0T+cklSFtL1Y/a5A9R8SA903vmhRw1NKK3CbYy/bUqlP7K1xKC/lXVUuOgXwF/YdyuWlKcmqY5CKJiovP4lboA+EHZvqrgLTvyuMb33WYkx8kX8MAX8UwwBnnhrsztaYZ56Dhb62rbtAwMeNrpFzIh4iEc+JpahO8cBsGkOzy6WFpSAAf7roJhqG7GC2ZajgdpGVNDBUHwNEJZzd1E4FNqP2WqOjR/cVSJzSck8Ufqfa5XIi32/a34B7F4p+SXloeUST2rE6PKLNL+a9y/79Pog/n59PAHV8YCnRtQscgAAAABJRU5ErkJggg==);
}

.hyplan .botdivbox .navbtn:nth-child(4) .img {
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAAAb1BMVEUAAACZnbKZnLGZnbKZnbKYnbOZnbKZnbGZnbKZnbKZnLKZnbKZnbKYnbKZnbKZnbKZnbKXm7CZnLGYnLCXl66ZnbKYnbOZnbKZnbGXm7CYnbGZnbKZnbKYnbKYnbOZmbOYmLCZnbKZnbKZnLOZnbJKcRizAAAAJHRSTlMAy6pnw4/V+oixpaztupdxeh7mNRbQmktAOlvvtGBZCivj4FBAMn1EAAABhUlEQVQ4y52V2ZaDIAxAg1KUutRqrWu17eT/v3EGgSFux87cp5zjVUwIAeYUmSfiIOiElxWwyzXMkZCH103tlga4IEhva6+NcYO4XXp33OEOlDHBXZKRiNRbm6t1D1cf8IDB1EXnG0SeRiJKGwY6d12lFCc8sJQMLD1OpNN+mDqfoTopGuAJ1FNYQWQqr/YoRCOayAfG4TKFoRJNBJATUdbciryWRMwBGiRiBa0VH1ARERvIqMgfpRXLB6NiBhI/+UeUIJxY+Iqnyvo5hYUTBcTuHYsQ6ybowHUr40zBS0ThQkNAxNI8FYgv8cMbY+FEt3S/XLrCk0u1o8k0JpmE/4pnlwwpz8mUh7O1KCGjIveFE6+Xmha8oWINrRYv6CuXbiHkRIzqxIrMU7xcU0C49Y8ZzglnjfulG1d/MSwk+kViG3f7KIipze5Y25qks8NlT1SPKBky7418frigxQPaTwfA30cKjP2+149ASfe8FBYM24N0+O9oPh72q+sjEp26PqLl9fENsrh9//ui3YgAAAAASUVORK5CYII=);
}

.hyplan .botdivbox .navbtn:nth-child(5) .img {
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAAAdVBMVEUAAACZnbGZnbOZnbKYmbOXnKKZnbKZnLGZnLKZnbKXm7CVmLCZnbKYnbKYnbKYnbKYnbGXnLGZnbKZnbKZnbKZnbOZnbKXm7GZnbKZnbKanrCWnLGZnLCZnbKZnbKZnbKVmq+ZnbKXnrKZnrOZnrOWnrSZnbK95gczAAAAJnRSTlMA+oDtFwWX5ol6Hgnw1JpcuSrAq9izrzqRVkQ/N/PgyxDPTp1yIsOKawQAAAFYSURBVDjLlZXpdoMgEIWvIuCeuiWm2dN23v8RSxtCkOXk+P3Uz4PcGQYsORZDUycJa4biiChlLslC5iVCZCIhh0Rk8NgwCsA2jsZbitByWFQfFOWjgoHbnm9yIzrrurRmH/SGjc6FvRPZIyVBDjJ1PxVQlG7OTYncTb4EvIf9FUhJ8dWTIQcgl962wkMc7XQlsAsVIqUzI4HrSE92KEhzyP7AP2ld/Uj6xsGIBbakgUVKhZJOGXrzR2jCIh0wUfqqxQgWESclXdCRpkYSEZmSGLhJMirWSjxZYnTpHnu6oTRLRzdzx0CzkjVjLJ4WXZJ0GF7xFCbST8VOiyd+bWhWsnnrlnDWJbycqee8f5XQa4rp2RS3CrPVFH6bXbKHKO+CDHmocc8dUq9xg0ehzkdaIlYcrjXH9f0AWD9SUE1k4wdr4CLmCY4l+/Ag3a8ZzeuHvX991P718QvfR5LVF0t5oAAAAABJRU5ErkJggg==);
}

.hyplan .botdivbox .navbtnac .img {
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAAA/FBMVEUAAAAAvf8Hsf8AuP8Atv8Jrv8Isf8Irf8Guv8Bz/8Jq/8Gtv8Ht/8Jr/8Gt/8Dx/8GuP8Fuv8Hsv8Ir/8Gs/8IsP8Atf8Cyf8EwP8FvP8FvP8Ev/8Awf8Gvf8IsP8Kq/8B0P8BzP8EwP8Jr/8KrP8Bz/8Gu/8B0P8Kqv8Irv8Jrf8Ew/8HtP8Jr/8Jqv8A0f8GuP8Guf8Ir/8Czv8A0P8Jq/8Gu/8A0P8Azf8Irv8Dwf8JrP8Dwv8GsP8A0f8HuP8Itv8Itf8Jrv8Jrf8Hsf8Hs/8Axf8Jrf8Isv8Gu/8Jr/8Gvv8ItP8Dx/8Cy/8Htv8HuP8ExP8Bz/8Ewf8eQUUtAAAAR3RSTlMABDsIFphDRIv7+/rt5tW4sJ2JejceD5qYlo+GHvr67+3t7e3t5ubT07i0sK+srKunpKCXiYl7eFtbWldUUDck4OB1cCclILR+nFsAAAGNSURBVDjLjZLXcsIwEEXXBocOBtuh9957b+mFEJKQ//+XoFgyki0znKfV3jNej7TAIGym3WrO48lVu9ONAHa8jMpHivIoxdWcQ8/RhGfotHqz/IFDfgYsQvRgQ5T5VUfo05aQg/oe8fjm+ZvRn4vEiLf4ZWiuVk22s8D3UvigSaJekmkV9FuKMU03gNX8H55K060EYBJ0N43eyP1OEQeDBN1HcyqMRxGnggqASB3DwBCmIhEmjGdrTkD+JvTBQt8IZQiSssdZVKFH0iD4v3Rk4rGmjGM/+HDlBC5OHPsMccsXt4bo3+vcuSPWwRH3PY79ENwb4Pj2BN7ncxaElllUUamaxRYobwa6KKLyRhfPmQLidaIIQuAaMQAAkWtEdCNaZofBIiqxSJKMho4SOT6bxSeSSPorFfFxYBYHOCji953vMO21y+V6RNXDqVi3SX8OGOn1IhIQhPolr04toKNh7zUczJ5ItnMFYFmWeFppydllyWvWvBJ/77VxgNYCYw1sUZVOLev1ZmsdRWWTPw3AAcWIrVDSAAAAAElFTkSuQmCC);
}

.hyplan .botdivbox .navbtnac .btntext {
  color: #68a6f7;
  font-weight: 700;
}

.hyplan .botdivbox .navbtnac:nth-child(2) .img {
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAABDlBMVEUAAAAGtP8Ftf8At/8Avf8Jrv8Gtv8Hs/8Hs/8Gt/8Fu/8Gt/8Bz/8Jq/8IsP8Gt/8KrP8Isv8Gt/8Itf8Dx/8Irv8AwP8GuP8Itv8GvP8Irv8DxP8IsP8Jrv8EvP8Fvv8Fvf8Fu/8Gtv8B0P8BzP8EwP8Jr/8Bz/8KrP8B0P8Kqv8Htf8Fuv8Ir/8Jrf8Jqv8A0f8FvP8Cyv8Fvv8Czv8Jsf8HsP8A0P8Jq/8Itf8Isf8A0P8Gvf8Azf8Dwf8Gs/8A0f8JrP8Gsv8Gr/8Atf8Auf8Fv/8Htf8FwP8Fu/8Euv8Jrv8Gu/8Htv8HtP8Isv8KrP8Dx/8Huf8Gvf8Cy/8Ewv8ExP8Bz/8JsP8Fv//mcjgNAAAAS3RSTlMAIR4WBJclO9iwinv7+/r07uXWzLh2Cu/q5puaXFhJMfr5+O3t7e3m5tPT0L24tKyro5qYl5OKiYmHgnhrW1tQNzcuKxkO+u/SmUOF39OFAAABkUlEQVQ4y4XR51bCQBAF4OumkYQmCkq3994LvdgoKqDI+7+IlCWZTQh8/2buzeScBKLS88Xhtt+/fXjxXIIndr/fJ/bvGWaRbvx9B/+NBJf8Tm+GnTxE8lXPw5UMIrb67Wk1Ru7Rnrtp30z+zpUEV/hZoMC/y+6AeElm1GzubUDtShi57hLxLMaMLnWNIbZBNptZcJe0uMEAGE3i3f5Rm3RvAIjTRQaWE7qPA1qTqsByKQQaTGH+oBcpE3qHMjBVDwmBjogwh5bAGR1BBGstQYRhLNcSrWHLuTFVuZ7RW068uFAb623R+vHK0LFz/YoIHUOPKjj1MUQTH3Q6qSBUH4l0mJ+W5RoEtWU7M6HZQxEORTvTAOsxH1x81ssA3E2HW7jcTrM7ACz4NxGFS5RHQYYhhU9PcHnikYIRaa8xFlTSWlVd4qoVLZUITpI9CWOpxgIpcIn5vQSm5NN5vVMZltiZd+8sBkJWvjwoMkTp8KxaOA0XSQk4awFFwizs4YDWDh4YPJWj50fhQCB8dB4tQ/APRlktiCsnLZAAAAAASUVORK5CYII=);
}

.hyplan .botdivbox .navbtnac:nth-child(3) .img {
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAABC1BMVEUAAAAAtv8Avf8ItP8Isv8Ft/8Hsf8GvP8Isf8Guv8Gtv8GuP8Gtf8Bz/8Jq/8Isf8KrP8FvP8Guf8DyP8Krf8Irv8Fuv8AuP8AzP8Htv8Htf8Itf8HtP8Gu/8Hsf8IsP8BzP8EwP8Jr/8Bz/8Gu/8KrP8Isv8B0f8Kqv8Irv8Jrf8Htf8A0P8Kq/8Irv8Cyv8DxP8Fvv8Ir/8Czv8Ht/8Az/8GvP8Is/8A0P8Iq/8Fu/8Bx/8ByP8Jrv8Htv8A0f8Azf8Au/8AtP8B0P8Fvv8B0P8Guf8Isv8Fu/8FuP8FvP8GvP8Auv8Jrf8JsP8Guv8Ht/8Isv8ItP8Fvv8Ew/8Dx/8GvP8Cy/8Bz/9/vvfRAAAATXRSTlMAFgRE3Toe+uiviO9b+/v37uvXuJeKUhkK/Pjq1no3+u3t7ebm5uHW1ri0sK+vm5qamJiXlIqKe3h4Y1taV0k3Hh4J7+7r0Mm/jYxXJZ9rMG0AAAGQSURBVDjLjc9nW8IwFIbhJ9EWhYKAgKiAe++9914gqOj//yWmXKUklVLvLzkneXOdBIO8OFxduEkm7xZWDy8kYS73Zn40M3uXdCN2kj8ByR3BH6eT311MnmCSG98hNiSa4vBXqOEiPqlyPZKSts3Pnjb9f3xG8H4kpj4iTAlcWx+RtlCuYk1PAax2czsChWZb7ArY99uMgGevPgaRafr2gdmabxCus63qERisdcyCVdM47nC1xl7hpaazKOttRr3sSa1lGMkYwbI3wBx+L73B+kH23XDsDq+A827KkjA3Ejacq8Fq29xnVOt24/F4Ade5qnb14ChjWmejE2ZwvNHh9LkAy10LDU2CUiNgDNTtoBIr/wuucFDvCLyxrjnA+l/QQg50uvl+pQQ8uMW8lhuQkK+bhgB12ZQH7ImqoRWsmiZslO3o4DYuMR0VnBa0ONUIDp71t57WaZNLvXJLEl9xOTy3XEQjc2G5nMR0lu4WS5/xh8ilgrFUTtCNnZ/TY3N5m1CVo7XFdCqVXlw7qmD4BR2sTXOI4ea7AAAAAElFTkSuQmCC);
}

.hyplan .botdivbox .navbtnac:nth-child(4) .img {
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAABX1BMVEUAAAAIt/8Gtv8FwP8Gtv8Fvf8Is/8JsP8AuP8Guf8Gu/8Fu/8Isf8Guv8Is/8Hs/8Hsf8Ft/8Isf8Jrv8Isv8Gu/8Guf8GtP8Guf8Hsv8GuP8Isf8Fu/8Fuv8IsP8Bz/8Htv8IsP8Jq/8Jrv8Gt/8GtP8Gtv8Jrv8EwP8Irv8Fuv8FuP8Htf8Hsv8AxP8Bzv8Htf8FvP8Isf8FvP8Fvf8Fvv8Isv8Isv8Hsf8IsP8GtP8Arv8FwP8Gvf8Kq/8EwP8Bz/8Isf8KrP8B0P8Kqv8DyP8Dxv8Irv8Htf8Jqv8A0f8IsP8Cyv8DxP8Irv8Fvv8Czv8Gu/8Iq/8A0P8Azf8DxP8JrP8A0f8Kr/8Axf8Auf8AzP8As/8B0P8GuP8Htf8IsP8Ht/8Ir/8A0P8Az/8IsP8Evv8Aov8Jrf8IsP8Is/8Htv8Guv8Dx/8Cy/8HuP8GvP8Ewv8ExP8Bz/8Fv/+DCV4SAAAAaHRSTlMAZsyq1ZDDqgTErMqvpaWOaUzLl5CIhzrqvrGhcGke+/v7++3W0ci0s4lfRD42Hu3h0snEwLB+dm9bKxb7+u/t5ubm09O4uLivrKulmpqamJd7eXhbWlc3MxYWCgrv7+/euZ2JiWE7FpbVhnEAAAIaSURBVDjLhc95U9pAHMbxR5tiECoCaoC2oNz3JVAQ71vrfV+9z5Bobcv7Hze7WROE4Oef/c08XyYDOp0fb68UQqEPK9vH57CU/7b432Txe75ndnkQ4gkXOrjs7k4Kdz0UTp5k4s6dhR3R3F2v3VpauzY6cf22j3UR3O6/vnZ5d/r3Gaesu1poa2arL5hku53k5yydFq5ouN+mhsGVHOCSbNsHkZ+7p17B/VLzE9MVZOnpxjDb5vIAxu95yK63cEzjDT3HacguwKcyJFSrmYrKQrWSqaok1EcfIKmP4YSaQVoL7SRMw61O0JCScGgO7ekSD0tphzk8ROCPjoT0ZSE9ScjXAKJGmBvQzMDuxww9c0YYhU/RBcBFBXBf+PoRkwo3aB8k4raYogjk1G5y6iZNYSxOV7ugKEWBKCo+wQj7fNqtjCHA108QWroRSPqf8dtY2HJhhK8CNo3QRd9R2OLd4SZq5tA2IGihBxCBYD0LJ19rkMxhFg0W1slDGKEELJlCZ8bPwnet8mtNUR+XAKRk5j1c9GWh3CkFIDjFQ/eYRoKtTMLahVMevfCzbSoIwitTQ+A8MdTlH/gqZ5FgmxeaZoT9yjnEkNHpkctDn2W/k30t0gTVkJ/RgG7vd1974MSNft2GiEc3CesucQMT0WvVeUV0Oov0yiJn6NL0hp9mYe8v9BJMLZuz5VQQlnJHW6vz4fD86tZRDh0eAHHQemJGJLbwAAAAAElFTkSuQmCC);
}

.hyplan .botdivbox .navbtnac:nth-child(5) .img {
  background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAABMlBMVEUAAAAKrP8Gt/8Auv8Htf8Jrv8GtP8Ar/8Auf8Avf8Gu/8Isv8Gtf8Arv8Jq/8KrP8GuP8Guv8Hs/8Dx/8Irv8CzP8EwP8GvP8IsP8Gs/8Av/8Bz/8Fuv8EwP8Isf8Isv8Hs/8HtP8Guv8HsP8HtP8HsP8Hs/8Cxv8Ev/8Irf8Hsv8Euf8Gs/8AyP8Gvf8IsP8Hsf8Gtv8BzP8Jr/8Bz/8KrP8Isf8B0P8Kqv8Fu/8Fuv8Gt/8Jqv8A0f8Htf8FvP8GvP8A0P8Jq/8Gvf8Gu/8Iq/8A0P8Gs/8A0f8JrP8Atf8Awv8B0P8Guf8Gt/8B0P8B0P8Gvf8Htv8Gt/8FvP8Hsf8Huf8Etv8Jrf8Gu/8Isv8Ht/8Jr/8Ew/8Gvf8JsP8Itf8Dx/8Cy/8Fv/8Bz/8Huf9IwGyVAAAAWHRSTlMA/n8J+5ceBhkE5YA6Ffvu7NjWuLaZmX9ELBb67+znzL+xr5qQiXpdW1pVPygg+vry7u3t5ubf09PBurOsq6mbiomJhXt5eE43NxgO/PTx7+vT0cmdk24/GpFdMAAAAcBJREFUOMuFzQdv2kAYxvGneMWOzQrQsneABLL3aLNn98ZuGmfw/b9CLl74Tj74SZZOz/uXDNrVxeH2l4/Fr9uHF1fgGhxvPIdsHA8QpZAtPjOK2QLA6qw9RljrgKZkHzmyCkKEuQeuOQEBhe7YUoEvdzdRDp7u3RRdOArlpynKBffH/xnaaZlZciDkJWb9NoNTZlqSARwNabu3wNsh8XN3PB4B0OiuIcANU1D2glUDdLr7ADihViLP21Sw6zjzn4szr+CGJWGgDX9jceRfz9AYeRASG8VI9OkGe/61gZTloULL+oN9K4aOf00hyQn30bV+oO9fSxA5YRJ58in+VeSGqyT8DHUcJm0PFdp2DQv2d8j+dRVpTniJ93aLxJ406tFhE3lR7JPYU8e86Zl/R+hwzK6oRtpsoS8GV+gm5ZcbmtUts6agFuw6UKHLuuCEplkV0ArWCoC2SaveuGHlUhqPbQDy8j1tK49ZZlqWQUj3jJV2mlkkvDLW/02xbsDRmxb24Gn+nagJn5qZ1GVUBITMhE5AiCrxOkkFbSHxJkKiB7AMKc5mcclAFPlkM5xtnsjguj4/2EnE44mdg/NrUF4AjClXTzBvsCUAAAAASUVORK5CYII=);
}

.hyplan .yxdivbox {
  float: left;
  width: 8.4rem;
  margin-left: 0.4rem;
  height: 0.93333rem;
  margin-top: 0.26667rem;
}

.hyplan .yxdivbox span {
  float: left;
  width: 1.73333rem;
  height: 0.93333rem;
  box-sizing: border-box;
  padding-right: 0.16rem;
}

.hyplan .yxdivbox .selediv {
  float: left;
  width: 6.66667rem;
  height: 0.93333rem;
  background: #f5f6fe;
  border: 0.02667rem solid #c0c2dd;
  border-radius: 0.13333rem;
  padding-left: 0.29333rem;
  position: relative;
  font-weight: 500;
  color: #30333e;
  font-size: 0.34667rem;
  outline: none;
}

.hyplan .yxdivbox .selediv img {
  width: 0.24rem;
  height: 0.13333rem;
  position: absolute;
  right: 0.29333rem;
  -webkit-transform: rotate(180deg);
  -ms-transform: rotate(180deg);
  transform: rotate(180deg);
}

.hyplan .yxdivbox font {
  margin: 0 0.24rem;
  font-weight: 500;
  color: #30333e;
}

.hyplan .yxdivbox .tiemselediv {
  width: 2.93333rem;
  float: none;
}

.hyplan .yxdivboxasd {
  float: left;
  width: 8.4rem;
  margin-left: 0.4rem;
  height: 0.93333rem;
  margin-top: 0.4rem;
  margin-bottom: 0.4rem;
}

.hyplan .yxdivboxasd div {
  width: 2.53333rem;
  height: 0.93333rem;
  background: #fff;
  border: 0.02667rem solid #68a6f7;
  border-radius: 0.13333rem;
  font-weight: 700;
  color: #68a6f7;
}

.hyplan .yxdivboxasd div:nth-child(2) {
  background: -webkit-linear-gradient(left, #2c66ee, #85ccf5);
  background: linear-gradient(90deg, #2c66ee, #85ccf5);
  color: #fff;
  border-color: transparent;
  margin-left: 0.26667rem;
}

.hyplan .tablebox {
  float: left;
  width: 8.8rem;
  overflow-x: scroll;
  background: #fff;
  margin-left: 0.4rem;
}

.hyplan .tablebox .tableboxinner {
  float: left;
  width: 100% !important;
  position: relative;
}

.hyplan .tablebox .tableboxinner .ltfixedbox {
  float: left;
  width: 1.86667rem;
  position: absolute;
}

.hyplan .tablebox .tableboxinner .ltfixedbox .lineboxdiv {
  width: 1.97333rem;
}

.hyplan .tablebox .tableboxinner .ltfixedbox .lineboxdiv div {
  width: 1.86667rem;
}

.hyplan .tablebox .tableboxinner .rtfixedbox {
  float: left;
  width: 6.93333rem;
  overflow-x: auto;
  margin-left: 1.81333rem;
}

.hyplan .tablebox .tableboxinner .rtfixedbox .rtfixedboxinner {
  float: left;
  width: 24.64rem;
}

.hyplan .tablebox .tableboxinner .lineboxdiv {
  float: left;
  width: 100%;
  background: #f5f5fd;
  border-radius: 0.13333rem;
  height: 0.93333rem;
}

.hyplan .tablebox .tableboxinner .lineboxdiv > div {
  float: left;
  width: 3.52rem;
  height: 0.93333rem;
  font-weight: 700;
  color: #7e88ad;
  font-size: 0.32rem;
}

.hyplan .tablebox .tableboxinner .lineboxdiv > div .img {
  width: 0.18667rem;
  height: 0.32rem;
  display: inline-block;
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAYCAMAAAD9GTxlAAAAdVBMVEUAAABmo/XBwt5npvjAwt7Awd3Awt3Awd1opvdopvdnpvbAwd3Awt7Cwt5npvhmpfe6xNhgn/+lvvJVleu/v9Vopvhopvdopvhopve/wt1npvfAwd2/wt3Bw95opvdnpfdopve/wt7AwNxnqvlmofdopvfAwt3oQuuNAAAAJXRSTlMAGOX57eTTz8q/pZWKbFo/GhANBgbu5NfTvLq6p6Gbg3tUUSoeCJE9rAAAAHNJREFUGNOtzMcBgzAUBNG1ySYH52yz6r9EkMQXKoB3m8vAGM9pC6e9kFkv1d84O0i+aLxtfbiodFUUQQ3UAZ3jHyd6UmQU9r7zYEt5tHeiHKHyhPj6+QPKtUrMCqkCxsPWE9Zw1XUfsOgSpZIOThPHDbQJynoUpsrXAqYAAAAASUVORK5CYII=)
    no-repeat;
  background-size: 100% 100%;
  margin-left: 0.18667rem;
  margin-top: 0.02667rem;
}

.hyplan .tablebox .tableboxinner .lineboxdiv > div .imgsd {
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAYCAMAAAD9GTxlAAAAaVBMVEUAAADBwt5mo/XAwd2Mq+BnpvjAwt1opvdopvfAwt1npvfAw93Awt7Cwt5npvi/wd26xNhhp//ExOtopvhopvdopfdopvdnpvdopfa/wt3Bwt5npfdopvdnpPdmpvdnqvlmofdopvfAwt1ku5v/AAAAIXRSTlMA5RjRBvnsyr+7n5SKbFpRGg4N7uTY07qnp6CDe0M8Kh69V/OOAAAAa0lEQVQY063HVwLCIBBAwaeQ3mPvZu9/SAUE9wCZv8EbjRlJZiNi5jhbyVdlCS7iXcNa+WndOkk6GEQZyHVzmo3SsKatAuWinNnrFjyz/3Yv6NOyB8A9tserw24E9uRWE03HZSktyftQTDgfau0SMwLSmJkAAAAASUVORK5CYII=)
    no-repeat;
  background-size: 100% 100%;
}

.hyplan .tablebox .tableboxinner .lineboxdiv > div .imgnone {
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAYCAMAAAAS21dbAAAAUVBMVEUAAACenr+ZnbKYnbKZnbKZnbKYnbCSoKiZnbKYnLGZnbKanbKZnbKZnbKZnrKZnbKZnbKZnrKZnLKZnbGZnbOYnLKYm7GZnrCTnbGVlaqZnbKg/skeAAAAGnRSTlMAB/NG59FeC8q6tqSfl3vxr62OinV0XDcaGF3Mfb4AAABpSURBVBjTrc9JFoUgEEPRoCL2v7HP/hcqp+RA4dg7e7ME4rD2ROIs2biYpqXXxR4oxpATg0myZlT7LIvURQlUVCrgq/uH9xnFZ0eleez5GOzZ3vzAlh9ccVsoZiD40+uR9GRr9KZxcBAXIZ0OxUixZc0AAAAASUVORK5CYII=)
    no-repeat;
  background-size: 100% 100%;
}

.hyplan .tablebox .tableboxinner .lineboxtext {
  background: #fff;
  height: 1.06667rem;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  border-radius: 0;
}

.hyplan .tablebox .tableboxinner .lineboxtext div {
  font-weight: 500;
  height: 1.04rem;
  color: #30333e;
}

.hyplan .tablebox .nonedat {
  float: left;
  width: 6.26667rem;
  height: 2.24rem;
  margin: 1.09333rem 0 1.2rem 1.2rem;
}

.hyplan .nonemoretex {
  float: left;
  width: 8.4rem;
  height: 1.30667rem;
  color: #fff;
  font-size: 0.32rem;
  font-weight: 500;
  color: #7e88ad;
}

.hyplan .topnoboard {
  float: left;
  width: 9.2rem;
  background: #fff;
  border-radius: 0.13333rem;
  margin-top: 0.26667rem;
  padding-top: 0.13333rem;
}

.meberdiv .toppartdiv .detailbox .detdiv > div,
.textcenter {
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}

.meberdiv .listbox > div,
.meberdiv .ltdivcont,
.meberdiv .toppartdiv .detailbox .detdiv > div,
.textcenter,
.textleft {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.meberdiv .listbox > div,
.meberdiv .ltdivcont,
.textleft {
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
}

.meberdiv {
  float: left;
  width: 100%;
}

.meberdiv div {
  box-sizing: border-box;
}

.meberdiv .ltdivcont {
  float: left;
  width: 100%;
  height: 0.53333rem;
  margin-top: 0.61333rem;
  font-size: 0.50667rem;
  font-weight: 500;
  color: #30333e;
}

.meberdiv .ltdivcont div {
  width: 0.13333rem;
  height: 0.53333rem;
  background-image: -webkit-linear-gradient(bottom, #0aabff, #06beff 75%, #01d1ff), -webkit-linear-gradient(#000, #000);
  background-image: linear-gradient(0deg, #0aabff, #06beff 75%, #01d1ff), linear-gradient(#000, #000);
  float: left;
  margin: 0 0.29333rem 0 0.4rem;
  border-radius: 0.05333rem;
}

.meberdiv .listbox {
  float: left;
  width: 50%;
  height: 2rem;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
}

.meberdiv .listbox > div {
  float: left;
  width: 100%;
  height: 0.37333rem;
  padding-left: 0.4rem;
  font-size: 0.34667rem;
  font-weight: 500;
  margin-top: 0.45333rem;
  color: #6d7683;
}

.meberdiv .listbox > div img {
  float: left;
  width: 0.37333rem;
  height: 0.37333rem;
  margin-right: 0.2rem;
}

.meberdiv .listbox > div:nth-child(2) {
  height: 0.45333rem;
  font-size: 0.45333rem;
  color: #30333e;
  margin-top: 0.26667rem;
}

.meberdiv .listbox:nth-child(2) div:nth-child(2) {
  color: #30333e;
}

.meberdiv .toppartdiv {
  float: left;
  width: 100%;
  height: 6.21333rem;
  background: #fff;
  border-bottom: 0.26667rem solid #f2f2f2;
}

.meberdiv .toppartdiv .topboarddiv {
  float: left;
  width: 9.2rem;
  height: 2rem;
  background-color: #fff;
  box-shadow: 0 0 0.26667rem 0 rgba(127, 143, 211, 0.3);
  border-radius: 0.21333rem;
  margin: 0.4rem 0 0 0.4rem;
}

.meberdiv .toppartdiv .detailbox {
  float: left;
  width: 100%;
  height: 0.69333rem;
  margin-top: 0.8rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}

.meberdiv .toppartdiv .detailbox .detdiv {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
  height: 0.69333rem;
}

.meberdiv .toppartdiv .detailbox .detdiv > div {
  width: 100%;
  height: 0.32rem;
  font-weight: 500;
  color: #6d7683;
  font-size: 0.32rem;
}

.meberdiv .toppartdiv .detailbox .detdiv > div .img {
  float: left;
  width: 0.37333rem;
  height: 0.37333rem;
  margin-right: 0.10667rem;
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAMAAABF0y+mAAAAY1BMVEUAAACZnbKZnbKZnLKZnbKZnbKYnLKXnbKZnbKYnbOZnbKYnLKZnbKZnbKYnLKZnbKYnLKYnLObnLOWnLCYnbKZnbGanLKamrGLoq6ZnbOZnrOZnbKYnbKZnLKbm62UlK6ZnbLcFo/PAAAAIHRSTlMA6fLZ+MNhSD0li4f6ysnITUEyK7ecWjcLu5ZwbWQcEx2OJoQAAADOSURBVCjPhZPpEoIwDIS3lGIvDkHB277/U+qoNAkOw/5i55uGdJMiywajYlQmWCxV6ZSlK4Fcm4RaR2xXpIWKXWZl+lP5o47O6ak389lv5TpldcAwf9efPhNpBLpsKgCaQXW9KfoHYNOqLDy/wFlz6GHIHJ/AgUEDxWAAOt4BRAAn7JmLAhbAyFOCYq4BgihrmLssGhJXuUMU8iKEHg8ZAvRas1oGjzeMFLwc2QBMgUYmh932Qyhp2BtrsrVggGska9z2UpOsN6qMynh6Di9Xf0I2UifZKAAAAABJRU5ErkJggg==)
    no-repeat;
  background-size: 100% 100%;
  position: relative;
}

.meberdiv .toppartdiv .detailbox .detdiv > div .img:hover .tipsbox {
  display: block;
}

.meberdiv .toppartdiv .detailbox .detdiv > div .img .tipsbox {
  float: left;
  width: 5.84rem;
  height: 0.64rem;
  background: #545974;
  font-weight: 500;
  color: #fff;
  text-align: center;
  line-height: 0.64rem;
  border-radius: 0.08rem;
  font-size: 0.26667rem;
  position: absolute;
  left: -0.18667rem;
  display: none;
  top: -0.8rem;
}

.meberdiv .toppartdiv .detailbox .detdiv > div .img .tipsbox font {
  width: 0;
  height: 0;
  float: left;
  border: 0.16rem solid transparent;
  position: absolute;
  left: 0.18667rem;
  bottom: -0.29333rem;
  border-top-color: #545974;
}

.meberdiv .toppartdiv .detailbox .detdiv > div:nth-child(2) {
  height: 0.37333rem;
  font-size: 0.37333rem;
  margin-top: 0.26667rem;
  font-weight: 500;
  color: #30333e;
}

.meberdiv .botboraddiv {
  float: left;
  width: 100%;
}

.meberdiv .botboraddiv .ltdivcont {
  margin-bottom: 0.26667rem;
}

.meberdiv .botboraddiv .listbox {
  width: 50%;
  float: left;
  height: 2.13333rem;
}

.meberdiv .botboraddiv .listbox div {
  padding-left: 0;
}

.meberdiv .botboraddiv .listbox div:nth-child(2) {
  color: #30333e !important;
}

.meberdiv .botboraddiv .listbox div .img {
  width: 0.37333rem;
  height: 0.37333rem;
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAMAAABF0y+mAAAAY1BMVEUAAACZnbKZnbKZnLKZnbKZnbKYnLKXnbKZnbKYnbOZnbKYnLKZnbKZnbKYnLKZnbKYnLKYnLObnLOWnLCYnbKZnbGanLKamrGLoq6ZnbOZnrOZnbKYnbKZnLKbm62UlK6ZnbLcFo/PAAAAIHRSTlMA6fLZ+MNhSD0li4f6ysnITUEyK7ecWjcLu5ZwbWQcEx2OJoQAAADOSURBVCjPhZPpEoIwDIS3lGIvDkHB277/U+qoNAkOw/5i55uGdJMiywajYlQmWCxV6ZSlK4Fcm4RaR2xXpIWKXWZl+lP5o47O6ak389lv5TpldcAwf9efPhNpBLpsKgCaQXW9KfoHYNOqLDy/wFlz6GHIHJ/AgUEDxWAAOt4BRAAn7JmLAhbAyFOCYq4BgihrmLssGhJXuUMU8iKEHg8ZAvRas1oGjzeMFLwc2QBMgUYmh932Qyhp2BtrsrVggGska9z2UpOsN6qMynh6Di9Xf0I2UifZKAAAAABJRU5ErkJggg==)
    no-repeat;
  background-size: 100% 100%;
  position: relative;
  margin-left: 0.17333rem;
}

.meberdiv .botboraddiv .listbox div .img:hover .tipsbox {
  display: block;
}

.meberdiv .botboraddiv .listbox div .img .tipsbox {
  float: left;
  width: 3.2rem;
  height: 0.64rem;
  background: #545974;
  font-weight: 500;
  color: #fff !important;
  text-align: center;
  line-height: 0.64rem;
  border-radius: 0.08rem;
  font-size: 0.26667rem;
  position: absolute;
  left: -0.18667rem;
  display: none;
  top: -0.8rem;
}

.meberdiv .botboraddiv .listbox div .img .tipsbox font {
  width: 0;
  height: 0;
  float: left;
  border: 0.16rem solid transparent;
  position: absolute;
  left: 0.21333rem;
  bottom: -0.29333rem;
  border-top-color: #545974;
}

.meberdiv .listcontentboxddd {
  float: left;
  width: 100%;
  padding: 0 0.4rem;
}

#xiajixq .collebox .showdetbox .showdetdiv div,
.textcenter {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#xiajixq .collebox .lvtitle,
#xiajixq .contentbox .contentboxinner .detailinfo .ltdivdt .bigdivlines,
#xiajixq .contentbox .contentboxinner .detailinfo .ltdivdt .linedivs,
#xiajixq .contentbox .contentboxinner .divtwopdiv > div,
.textleft {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#xiajixq {
  float: left;
  width: 100%;
  height: 100%;
  background: #f2f2f2;
}

#xiajixq .tablebox .rtfixedboxinner {
  width: 21.38667rem !important;
}

#xiajixq .contentbox .contentboxinner {
  padding: 0.4rem 0.4rem 0.4rem;
}

#xiajixq .contentbox .contentboxinner .detailinfo {
  float: left;
  width: 100%;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  margin-bottom: 0.34667rem;
}

#xiajixq .contentbox .contentboxinner .detailinfo .ltdivdt {
  float: left;
  width: 7.06667rem;
  height: 4.30667rem;
  padding-top: 0.24rem;
}

#xiajixq .contentbox .contentboxinner .detailinfo .ltdivdt .linedivs {
  float: left;
  width: 100%;
  height: 0.32rem;
  margin-top: 0.21333rem;
  font-size: 0.32rem;
  font-weight: 500;
  color: #6d7683;
}

#xiajixq .contentbox .contentboxinner .detailinfo .ltdivdt .linedivs font {
  color: #30333e;
}

#xiajixq .contentbox .contentboxinner .detailinfo .ltdivdt .bigdivlines {
  float: left;
  width: 100%;
  height: 0.45333rem;
  font-size: 0.45333rem;
  font-weight: 500;
  color: #30333e;
  margin-top: 0.26667rem;
  margin-bottom: 0.34667rem;
}

#xiajixq .contentbox .contentboxinner .detailinfo .ltdivdt .bigdivlines img {
  width: 0.37333rem;
  height: 0.37333rem;
  margin-left: 0.28rem;
}

#xiajixq .contentbox .contentboxinner .detailinfo .rtdivdt {
  float: left;
  width: 1.33333rem;
}

#xiajixq .contentbox .contentboxinner .detailinfo .rtdivdt img {
  float: left;
  width: 1.33333rem;
  height: 1.33333rem;
  margin-top: 0.26667rem;
}

#xiajixq .contentbox .contentboxinner .divtwopdiv {
  float: left;
  width: 100%;
}

#xiajixq .contentbox .contentboxinner .divtwopdiv > div {
  float: left;
  width: 50%;
  height: 0.74667rem;
  font-size: 0.32rem;
  font-weight: 500;
  color: #6d7683;
}

#xiajixq .contentbox .contentboxinner .divtwopdiv > div font {
  color: #30333e;
  font-weight: 700;
}

#xiajixq .contentbox .contentboxinner .divtwopdiv:last-child {
  margin-bottom: 0.34667rem;
}

#xiajixq .collebox {
  float: left;
  width: 100%;
  background: #fff;
  border-radius: 0.13333rem;
  padding: 0 0.4rem;
}

#xiajixq .collebox .lvtitle {
  float: left;
  width: 100%;
  height: 1.33333rem;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  font-weight: 700;
  color: #30333e;
  font-size: 0.37333rem;
  position: relative;
}

#xiajixq .collebox .lvtitle img {
  width: 0.37333rem;
  height: 0.21333rem;
  position: absolute;
  -webkit-transform: rotate(0deg);
  -ms-transform: rotate(0deg);
  transform: rotate(0deg);
  -webkit-transition: all 0.15s linear;
  transition: all 0.15s linear;
  right: 0;
}

#xiajixq .collebox .showdetbox {
  float: left;
  width: 100%;
  height: 2rem;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}

#xiajixq .collebox .showdetbox .showdetdiv {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
}

#xiajixq .collebox .showdetbox .showdetdiv div {
  width: 100%;
  height: 0.32rem;
  font-size: 0.32rem;
  font-weight: 500;
  color: #6d7683;
  margin-top: 0.50667rem;
}

#xiajixq .collebox .showdetbox .showdetdiv div:nth-child(2) {
  font-weight: 500;
  color: #30333e;
  height: 0.45333rem;
  margin-top: 0.32rem;
  font-size: 0.45333rem;
}

#xiajixq .collebox:nth-child(2) {
  padding: 0;
}

#xiajixq .collebox:nth-child(2) .lvtitle {
  width: 8.4rem;
  margin-left: 0.4rem;
}

#xiajixq .colleboxac {
  height: 1.30667rem;
  overflow: hidden;
}

#xiajixq .colleboxac .tablebox .tableboxinner .lineboxdiv div:first-child {
  display: none !important;
}

#xiajixq .colleboxac .lvtitle img {
  -webkit-transform: rotate(180deg);
  -ms-transform: rotate(180deg);
  transform: rotate(180deg);
}

.popover-content {
  padding: 0.05333rem 0.10667rem;
  font-size: 0.32rem;
}

.popover-content span {
  margin: 0 0.10667rem;
}

#defitscont .collebox .showdetbox .showdetdiv div,
.textcenter {
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}

#defitscont .collebox .lvtitle,
#defitscont .collebox .showdetbox .showdetdiv div,
.textcenter,
.textleft {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#defitscont .collebox .lvtitle,
.textleft {
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
}

#defitscont,
.memberpop {
  width: 100%;
  height: 100%;
}

#defitscont {
  float: left;
  background: #f2f2f2;
}

#defitscont .contentbox .contentboxinner {
  padding: 0.4rem;
}

#defitscont .contentbox .contentboxinner .rtfixedboxinner {
  width: 21.33333rem !important;
}

#defitscont .collebox {
  float: left;
  width: 100%;
  background: #fff;
  border-radius: 0.13333rem;
}

#defitscont .collebox .lvtitle {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -webkit-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 0 0.32rem;
  width: 100%;
  height: 1.33333rem;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  font-weight: 700;
  color: #30333e;
  font-size: 0.37333rem;
  position: relative;
}

#defitscont .collebox .lvtitle .ngblue {
  width: 0.37333rem;
  height: 0.21333rem;
  position: absolute;
  right: 0.32rem;
  -webkit-transition: all 0.15s linear;
  transition: all 0.15s linear;
  -webkit-transform: rotate(0deg);
  -ms-transform: rotate(0deg);
  transform: rotate(0deg);
}

#defitscont .collebox .lvtitle div {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -webkit-flex-direction: row;
  -ms-flex-direction: row;
  flex-direction: row;
}

#defitscont .collebox .lvtitle div img {
  width: 0.10667rem;
  height: 0.42667rem;
  display: block;
  margin-top: 0.05333rem;
  margin-right: 0.2rem;
}

#defitscont .collebox .showdetbox {
  float: left;
  width: 100%;
  height: 2rem;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}

#defitscont .collebox .showdetbox:last-child {
  border: none;
}

#defitscont .collebox .showdetbox .showdetdiv {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
}

#defitscont .collebox .showdetbox .showdetdiv div {
  width: 100%;
  height: 0.32rem;
  font-size: 0.32rem;
  font-weight: 500;
  color: #6d7683;
  margin-top: 0.50667rem;
}

#defitscont .collebox .showdetbox .showdetdiv div:nth-child(2) {
  font-weight: 500;
  color: #30333e;
  height: 0.45333rem;
  margin-top: 0.32rem;
  font-size: 0.45333rem;
}

#defitscont .colleboxac {
  height: 1.30667rem;
  overflow: hidden;
}

#defitscont .colleboxac .lvtitle > img {
  -webkit-transform: rotate(180deg);
  -ms-transform: rotate(180deg);
  transform: rotate(180deg);
}

.finace .ltnavbtn,
.textleft {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.finace {
  float: left;
  width: 100%;
  background: #f2f2f2;
}

.finace .ltnavbtn {
  float: left;
  width: 100%;
  height: 1.6rem;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  font-weight: 700;
  color: #30333e;
  font-size: 0.37333rem;
  position: relative;
  background: #fff;
}

.finace .ltnavbtn .yxico {
  width: 0.45333rem;
  height: 0.45333rem;
  margin: 0 0.4rem;
}

.finace .ltnavbtn .arrow {
  width: 0.21333rem;
  height: 0.37333rem;
  position: absolute;
  right: 0.4rem;
}

.finacegame {
  float: left;
  background: #f2f2f2;
}

.finacegame .contentbox .contentboxinner {
  padding: 0.13333rem 0.4rem 0.4rem;
}

.finacegame .contentbox .contentboxinner .tableboxinner {
  width: 28.5rem;
}

#finaceyhhl {
  float: left;
  background: #f2f2f2;
}

#finaceyhhl .contentbox .contentboxinner {
  padding: 0.13333rem 0.4rem 0.4rem;
}

#finaceyhhl .rtfixedboxinner {
  width: 10.82667rem;
}

.textcenter,
.yjbaobiao .contentbox .contentboxinner .topnoboard .yxdivbox .chaxunbtn,
.yjbaobiao .contentbox .contentboxinner .topnoboard .yxdivbox .selediv {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.textleft,
.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx div:nth-child(2),
.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx div:nth-child(3) {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.textright,
.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.yjbaobiao {
  float: left;
  width: 100%;
  background: #f2f2f2;
}

.yjbaobiao .contentbox .contentboxinner {
  padding: 0.13333rem 0.4rem 0.4rem;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .yxdivbox {
  margin: 0.4rem;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .yxdivbox .selediv {
  width: 5.6rem;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .yxdivbox .chaxunbtn {
  float: left;
  width: 2.53333rem;
  height: 0.93333rem;
  background: -webkit-linear-gradient(left, #01d1ff, #0aabff);
  background: linear-gradient(90deg, #01d1ff, #0aabff);
  border-radius: 0.13333rem;
  font-weight: 700;
  color: #fff;
  font-size: 0.37333rem;
  margin-left: 0.26667rem;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx {
  float: left;
  width: 8.4rem;
  height: 1.06667rem;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  margin-left: 0.4rem;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx:last-child {
  border-bottom: none;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx .font {
  width: 0.37333rem;
  height: 0.37333rem;
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAMAAABF0y+mAAAAY1BMVEUAAACZnbKZnbKZnLKZnbKZnbKYnLKXnbKZnbKYnbOZnbKYnLKZnbKZnbKYnLKZnbKYnLKYnLObnLOWnLCYnbKZnbGanLKamrGLoq6ZnbOZnrOZnbKYnbKZnLKbm62UlK6ZnbLcFo/PAAAAIHRSTlMA6fLZ+MNhSD0li4f6ysnITUEyK7ecWjcLu5ZwbWQcEx2OJoQAAADOSURBVCjPhZPpEoIwDIS3lGIvDkHB277/U+qoNAkOw/5i55uGdJMiywajYlQmWCxV6ZSlK4Fcm4RaR2xXpIWKXWZl+lP5o47O6ak389lv5TpldcAwf9efPhNpBLpsKgCaQXW9KfoHYNOqLDy/wFlz6GHIHJ/AgUEDxWAAOt4BRAAn7JmLAhbAyFOCYq4BgihrmLssGhJXuUMU8iKEHg8ZAvRas1oGjzeMFLwc2QBMgUYmh932Qyhp2BtrsrVggGska9z2UpOsN6qMynh6Di9Xf0I2UifZKAAAAABJRU5ErkJggg==)
    no-repeat;
  background-size: 100% 100%;
  margin-right: 0.4rem;
  position: relative;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx .font:hover .tipsbox {
  display: block;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx .font .tipsbox {
  float: left;
  width: 7.46667rem;
  height: 0.64rem;
  background: #545974;
  font-weight: 500;
  color: #fff;
  text-align: center;
  line-height: 0.64rem;
  border-radius: 0.08rem;
  font-size: 0.26667rem;
  position: absolute;
  left: -0.18667rem;
  display: none;
  top: -0.8rem;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx .font .tipsbox font {
  width: 0;
  height: 0;
  float: left;
  border: 0.16rem solid transparent;
  position: absolute;
  left: 0.18667rem;
  bottom: -0.29333rem;
  border-top-color: #545974;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx .fontss {
  width: 0;
  height: 0;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx div {
  height: 1.06667rem;
  font-weight: 500;
  color: #30333e;
  font-size: 0.32rem;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx div:nth-child(2) {
  width: 3.14667rem;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx div:nth-child(3) {
  width: 4.42667rem;
  position: relative;
}

.yjbaobiao .contentbox .contentboxinner .topnoboard .detlinebx div:nth-child(3) font {
  color: #ff685d;
  position: absolute;
  right: 0.26667rem;
}

#finacedcjl {
  float: left;
  background: #f2f2f2;
}

#finacedcjl .contentbox .contentboxinner {
  padding: 0.13333rem 0.4rem 0.4rem;
}

#finacedcjl .rtfixedboxinner {
  width: 10.82667rem;
}

#finacptbaoobiao {
  float: left;
  background: #f2f2f2;
}

#finacptbaoobiao .contentbox .contentboxinner {
  padding: 0.13333rem 0.4rem 0.4rem;
}

#finacptbaoobiao .rtfixedboxinner {
  width: 10.82667rem;
}

#finacptbaoobiao .nonedat {
  background-image: url(data:image/png;base64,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);
  background-size: 100%;
}

.title-left[data-v-47135c9a] {
  height: 0.53333rem;
  padding-left: 0.21333rem;
  font-size: 0.42667rem;
  font-weight: 700;
  border-left: 0.08rem solid #68a6f7;
}

.icon-right[data-v-47135c9a] {
  width: 0.37333rem;
  height: 0.24rem;
  margin-top: 0.13333rem;
}

.url-content .qrcode-warp[data-v-47135c9a] {
  position: relative;
}

.url-content .content-img[data-v-47135c9a] {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.url-content .qrcode-img[data-v-47135c9a] {
  width: 2.88rem;
  height: 2.88rem;
  position: absolute;
  left: 0.48rem;
  bottom: 0.48rem;
}

.url-content .content-link[data-v-47135c9a] {
  height: 0.96rem;
  line-height: 0.96rem;
  font-size: 0.37333rem;
  background-color: #eef0f8;
  border-radius: 0.10667rem;
  padding: 0 0.10667rem;
  margin: 0.32rem 0;
}

.button-groups[data-v-47135c9a] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
}

.button-groups .button-item[data-v-47135c9a] {
  width: 2.66667rem;
  height: 0.96rem;
  border-radius: 0.10667rem;
}

#promotion .fzcgtipsbox .botcontent div,
#promotion .fzcgtipsbox .fztitle,
#promotion .navbtnlines .navbtnline,
#promotion .qrpopshow .baocunbtn,
.textcenter {
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}

#promotion .fzcgtipsbox .botcontent div,
#promotion .fzcgtipsbox .fztitle,
#promotion .navbtnlines .navbtnline,
#promotion .qrpopshow .baocunbtn,
.textcenter,
.textleft {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.textleft {
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
}

#promotion {
  float: left;
  width: 100%;
  height: 100%;
  background: #f2f2f2;
}

#promotion .fzcgtipsbox {
  float: left;
  width: 7.2rem;
  height: 5.2rem;
  background: #fff;
  border-radius: 0.24rem;
}

#promotion .fzcgtipsbox .fztitle {
  float: left;
  width: 100%;
  height: 0.42667rem;
  font-size: 0.42667rem;
  font-weight: 700;
  color: #30333e;
  margin-top: 0.69333rem;
}

#promotion .fzcgtipsbox .fztipscontent {
  float: left;
  width: 100%;
  height: 2.85333rem;
  padding: 0.64rem 0.74667rem 0 0.74667rem;
  font-size: 0.37333rem;
  font-weight: 500;
  color: #000;
  line-height: 0.53333rem;
  word-break: break-all;
}

#promotion .fzcgtipsbox .botcontent {
  float: left;
  width: 100%;
  height: 1.2rem;
  border-top: 0.02667rem solid #cdd1df;
}

#promotion .fzcgtipsbox .botcontent div {
  float: left;
  width: 50%;
  height: 1.17333rem;
  font-size: 0.45333rem;
  font-weight: 500;
  color: #000;
}

#promotion .fzcgtipsbox .botcontent div:nth-child(2) {
  border-left: 0.02667rem solid #cdd1df;
  color: #68a6f7;
}

#promotion .qrpopshow {
  float: left;
  width: 7.2rem;
  height: 8.26667rem;
  background: #fff;
  border-radius: 0.24rem;
}

#promotion .qrpopshow img {
  float: left;
  width: 4.93333rem;
  height: 4.93333rem;
  margin: 1.06667rem 1.13333rem 0.66667rem 1.13333rem;
}

#promotion .qrpopshow .baocunbtn {
  float: left;
  width: 2.53333rem;
  height: 0.93333rem;
  background: #fff;
  border: 0.02667rem solid #68a6f7;
  border-radius: 0.13333rem;
  margin-left: 2.33333rem;
  font-weight: 700;
  color: #68a6f7;
  font-size: 0.37333rem;
}

#promotion .contentbox {
  height: calc(100% - 2.72rem);
}

#promotion .contentbox .content-item {
  margin-bottom: 0.32rem;
}

#promotion .navbtnlines {
  float: left;
  width: 100%;
  height: 1.33333rem;
  background: #fff;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-justify-content: space-around;
  -ms-flex-pack: distribute;
  justify-content: space-around;
}

#promotion .navbtnlines .navbtnline {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
  height: 100%;
  color: #6d7683;
  font-weight: 500;
  font-size: 0.37333rem;
  position: relative;
}

#promotion .navbtnlines .navbtnline font {
  float: left;
  width: 1.12rem;
  height: 0.10667rem;
  position: absolute;
  background: #68a6f7;
  bottom: 0;
  display: none;
}

#promotion .navbtnlines .navbtnlineac {
  font-weight: 700;
  color: #30333e;
}

#promotion .navbtnlines .navbtnlineac font {
  display: block;
}

.textcenter {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#noticediv .botdetilpop .botnotcont .botnotcontinner .nttitle .dftitle,
#noticediv .botdetilpop .botnotcont .botnotcontinner .nttitle .dttiem,
#noticediv .botdiv .noticediv .nottime,
#noticediv .botdiv .noticediv .nottitle,
#noticediv .topbd .divlistdivds div,
.textleft {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.textright {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#noticediv {
  float: left;
  background: #fff;
  height: 100%;
  width: 100%;
}

#noticediv .contentbox {
  height: calc(100% - 6.66667rem);
}

#noticediv .botdetilpop {
  float: left;
  width: 100%;
  height: 100%;
}

#noticediv .botdetilpop .botnotcont {
  float: left;
  width: 100%;
  height: calc(100% - 1.33333rem);
  overflow-y: auto;
}

#noticediv .botdetilpop .botnotcont .botnotcontinner {
  float: left;
  width: 100%;
  padding: 0.4rem;
}

#noticediv .botdetilpop .botnotcont .botnotcontinner .nttitle {
  float: left;
  width: 100%;
  height: 1.44rem;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  margin-top: 0.48rem;
}

#noticediv .botdetilpop .botnotcont .botnotcontinner .nttitle .dftitle {
  float: left;
  width: 100%;
  height: 0.42667rem;
  font-size: 0.42667rem;
  font-weight: 700;
  color: #424653;
}

#noticediv .botdetilpop .botnotcont .botnotcontinner .nttitle .dttiem {
  float: left;
  width: 100%;
  height: 0.32rem;
  font-size: 0.32rem;
  font-weight: 500;
  color: #9ca3bf;
  margin-top: 0.26667rem;
}

#noticediv .botdetilpop .botnotcont .botnotcontinner .maintext {
  float: left;
  width: 100%;
  font-weight: 500;
  color: #424653;
  font-size: 0.37333rem;
  line-height: 0.64rem;
  padding-top: 0.53333rem;
}

#noticediv .botdetilpop .botnotcont .botnotcontinner .maintext div {
  float: none;
}

#noticediv .topbd {
  float: left;
  width: 100%;
  border-bottom: 0.26667rem solid #f2f2f2;
  background: #fff;
}

#noticediv .topbd .divlistdivds {
  float: left;
  width: 100%;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6) !important;
  height: 1.6rem;
}

#noticediv .topbd .divlistdivds:nth-child(3) {
  border-bottom: none;
}

#noticediv .topbd .divlistdivds:nth-child(3) div img {
  width: 0.45333rem;
  height: 0.46667rem;
}

#noticediv .topbd .divlistdivds:nth-child(2) div img {
  width: 0.4rem;
  height: 0.36rem;
}

#noticediv .topbd .divlistdivds div {
  float: left;
  width: 3.06667rem;
  height: 100%;
  font-weight: 500;
  color: #6d7683;
  font-size: 0.37333rem;
}

#noticediv .topbd .divlistdivds div img {
  width: 0.41333rem;
  height: 0.45333rem;
  margin-right: 0.42667rem;
  margin-left: 0.4rem;
}

#noticediv .topbd .divlistdivds div:nth-child(2) {
  width: 6.93333rem;
  font-weight: 700;
  color: #30333e;
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
}

#noticediv .topbd .divlistdivds div:nth-child(2) img {
  width: 0.37333rem;
  height: 0.37333rem;
  margin-right: 0.4rem;
}

#noticediv .botdiv {
  float: left;
  width: 100%;
}

#noticediv .botdiv .noticediv {
  float: left;
  width: 100%;
  border-bottom: 0.02667rem solid rgba(205, 209, 223, 0.6);
  height: 3.06667rem;
  padding: 0 0.26667rem;
}

#noticediv .botdiv .noticediv .nottitle {
  float: left;
  width: 100%;
  height: 0.37333rem;
  font-size: 0.37333rem;
  font-weight: 700;
  color: #424653;
  margin-top: 0.53333rem;
}

#noticediv .botdiv .noticediv .nottitle font {
  width: 0.21333rem;
  height: 0.21333rem;
  background: #e73144;
  border-radius: 0.10667rem;
  display: inline-block;
  margin-left: 0.25333rem;
}

#noticediv .botdiv .noticediv .nottime {
  float: left;
  width: 100%;
  height: 0.32rem;
  font-size: 0.32rem;
  color: #9ca3bf;
  margin-top: 0.21333rem;
}

#noticediv .botdiv .noticediv .nottext {
  float: left;
  width: 9.29333rem;
  height: 0.92rem;
  font-size: 0.32rem;
  font-weight: 500;
  color: #424653;
  line-height: 0.50667rem;
  margin: 0.4rem 0;
  text-align: left;
  text-overflow: ellipsis;
}

#noticediv .botdiv .noticedivrd div {
  color: #9ca3bf !important;
}

#tcrecord .contentdiv .contentdivinner .maincontent .conttitle .tptitle,
#tcrecord .contentdiv .contentdivinner .maincontent .datalines .bottitle div,
#tcrecord .contentdiv .contentdivinner .maincontent .datalines .datatitle div,
#tcrecord .headlineds,
#tcrecord .toptitle div,
.textleft {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#tcrecord .contentdiv .contentdivinner .maincontent .hasmorebtn,
.textcenter {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#tcrecord .contentdiv .contentdivinner .maincontent .datalines .bottitle div:nth-child(2),
#tcrecord .contentdiv .contentdivinner .maincontent .datalines .datatitle div:nth-child(2),
.textright {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

#tcrecord {
  position: fixed;
  top: 0;
  z-index: 1000;
  left: 0;
  background: #f5f6fa;
  width: 100%;
  height: 100%;
}

#tcrecord .toptitle div {
  position: absolute;
  width: 2.08rem;
  height: 1.17333rem;
  top: 0;
  right: 0;
  font-size: 0.42667rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #373c4a;
}

#tcrecord .headlineds {
  float: left;
  width: 100%;
  height: 1.06667rem;
  color: #373c4a;
  font-weight: 500;
  font-size: 0.37333rem;
  padding-left: 0.4rem;
  background: #fff;
  box-shadow: 0 0 0.21333rem 0 rgba(130, 143, 190, 0.3);
}

#tcrecord .headlineds font {
  color: #e81d32;
  margin-left: 0.26667rem;
}

#tcrecord .contentdiv {
  float: left;
  width: 100%;
  height: calc(100% - 2.24rem);
  overflow-x: hidden;
  overflow-y: scroll;
}

#tcrecord .contentdiv .contentdivinner {
  float: left;
  width: 100%;
  padding: 0 0.4rem 0.26667rem;
}

#tcrecord .contentdiv .contentdivinner .maincontent {
  float: left;
  width: 9.2rem;
  background: #fff;
  border-radius: 0.26667rem;
  margin-top: 0.4rem;
}

#tcrecord .contentdiv .contentdivinner .maincontent .conttitle {
  float: left;
  width: 100%;
  height: 1.86667rem;
  border-bottom: 0.02667rem solid #c6c6ca;
}

#tcrecord .contentdiv .contentdivinner .maincontent .conttitle .tptitle {
  float: left;
  width: 100%;
  height: 0.48rem;
  font-size: 0.48rem;
  font-weight: 700;
  color: #373c4a;
  padding-left: 0.4rem;
  margin-top: 0.45333rem;
}

#tcrecord .contentdiv .contentdivinner .maincontent .conttitle .bottutle {
  float: left;
  width: 100%;
  height: 0.32rem;
  font-size: 0.32rem;
  font-weight: 500;
  color: #6b728d;
  margin-top: 0.21333rem;
  padding-left: 0.4rem;
}

#tcrecord .contentdiv .contentdivinner .maincontent .datalines {
  float: left;
  width: 8.4rem;
  border-bottom: 0.02667rem solid #c6c6ca;
  height: 1.6rem;
  margin-left: 0.4rem;
}

#tcrecord .contentdiv .contentdivinner .maincontent .datalines:nth-last-child(2) {
  border: none;
}

#tcrecord .contentdiv .contentdivinner .maincontent .datalines .datatitle {
  float: left;
  width: 100%;
  height: 0.4rem;
  margin-top: 0.32rem;
}

#tcrecord .contentdiv .contentdivinner .maincontent .datalines .datatitle div {
  float: left;
  width: 50%;
  height: 0.4rem;
  color: #373c4a;
  font-family: DIN;
  font-weight: 500;
  font-size: 0.37333rem;
}

#tcrecord .contentdiv .contentdivinner .maincontent .datalines .datatitle div:nth-child(2) {
  color: #e81d32;
}

#tcrecord .contentdiv .contentdivinner .maincontent .datalines .datatitle div font {
  width: 0.8rem;
  display: inline-block;
  height: 0.4rem;
  margin-right: 0.26667rem;
  background: url(data:image/png;base64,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)
    no-repeat;
  background-size: 100% 100%;
}

#tcrecord .contentdiv .contentdivinner .maincontent .datalines .bottitle {
  float: left;
  width: 100%;
  margin-top: 0.26667rem;
}

#tcrecord .contentdiv .contentdivinner .maincontent .datalines .bottitle div {
  float: left;
  width: 50%;
  font-size: 0.32rem;
  color: #6b728d;
  height: 0.32rem;
}

#tcrecord .contentdiv .contentdivinner .maincontent .hasmorebtn {
  float: left;
  width: 100%;
  height: 1.33333rem;
  border-top: 0.02667rem solid #c6c6ca;
  color: #f3aa57;
  font-size: 0.42667rem;
  font-weight: 500;
}

.memberreport .contentdiv .contentdivinner .contenbox .btcontentbox .div div,
.memberreport .contentdiv .contentdivinner .contenbox .cttitle div,
.memberreport .popmaskdiv .linedivboxdd div,
.memberreport .popmaskdiv .smtips,
.memberreport .timetitle span,
.memberreport .toptitle div,
.textleft {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.memberreport .popmaskdiv .btndivs .btndiv,
.memberreport .timetitle,
.textcenter {
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}

.memberreport .popmaskdiv .btndivs .btndiv,
.memberreport .popmaskdiv .linedivboxdd div:nth-child(2),
.memberreport .timetitle,
.textcenter,
.textright {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.memberreport .popmaskdiv .linedivboxdd div:nth-child(2),
.textright {
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
}

.memberreport {
  position: fixed;
  top: 0;
  z-index: 1000;
  left: 0;
  background: #f5f6fa;
  width: 100%;
  height: 100%;
}

.memberreport .timetitle {
  float: left;
  width: 100%;
  height: 1.17333rem;
  position: relative;
  font-size: 0.48rem;
  font-family: PingFang SC;
  font-weight: 700;
  color: #373c4a;
  background: #fff;
}

.memberreport .timetitle img {
  width: 0.32rem;
  height: 0.53333rem;
  position: absolute;
  left: 0.50667rem;
}

.memberreport .timetitle span {
  width: 2.08rem;
  height: 1.17333rem;
  position: absolute;
  right: 0;
  font-family: PingFang SC;
  font-size: 0.42667rem;
  color: #373c4a;
  font-weight: 500;
}

.memberreport .popmaskdiv {
  width: 100%;
  height: 100%;
}

.memberreport .popmaskdiv .smtips {
  float: left;
  width: 100%;
  height: 0.69333rem;
  font-size: 0.32rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #373c4a;
  padding-left: 0.4rem;
  background: #fff;
}

.memberreport .popmaskdiv .btndivs {
  float: left;
  width: 100%;
  padding-left: 0.13333rem;
  padding-top: 0.4rem;
  background: #fff;
}

.memberreport .popmaskdiv .btndivs .btndiv {
  float: left;
  width: 2.08rem;
  height: 0.93333rem;
  background: #fff;
  border: 0.02667rem solid #d9ddeb;
  border-radius: 0.13333rem;
  font-size: 0.37333rem;
  font-weight: 500;
  color: #373c4a;
  margin-left: 0.26667rem;
  margin-bottom: 0.26667rem;
}

.memberreport .popmaskdiv .btndivs .btndivac {
  background: -webkit-linear-gradient(left, #2c66ee, #85ccf5);
  background: linear-gradient(90deg, #2c66ee, #85ccf5);
  color: #fff;
  border: none;
}

.memberreport .popmaskdiv .linedivboxdd {
  float: left;
  width: 100%;
  height: 1.33333rem;
  background: #fff;
  padding: 0 0.4rem;
}

.memberreport .popmaskdiv .linedivboxdd div {
  float: left;
  width: 30%;
  height: 1.33333rem;
  font-size: 0.42667rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #373c4a;
}

.memberreport .popmaskdiv .linedivboxdd div:nth-child(2) {
  width: 70%;
}

.memberreport .popmaskdiv .linedivboxdd div:nth-child(2) img {
  width: 0.16rem;
  height: 0.26667rem;
  margin-left: 0.34667rem;
}

.memberreport .popmaskdiv .spdivline {
  border-bottom: 0.02667rem solid #c6c6ca;
  margin-bottom: 0;
}

.memberreport .toptitle div {
  position: absolute;
  width: 2.08rem;
  height: 1.17333rem;
  top: 0;
  right: 0;
  font-size: 0.42667rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #373c4a;
}

.memberreport .contentdiv {
  float: left;
  width: 100%;
  height: calc(100% - 1.17333rem);
  overflow-x: hidden;
  overflow-y: scroll;
}

.memberreport .contentdiv .contentdivinner {
  float: left;
  width: 100%;
  padding-bottom: 0.26667rem;
}

.memberreport .contentdiv .contentdivinner .contenbox {
  float: left;
  width: 9.2rem;
  height: 2.93333rem;
  background: #fff;
  border-radius: 0.26667rem;
  margin-left: 0.4rem;
  margin-top: 0.4rem;
  padding: 0 0.4rem;
}

.memberreport .contentdiv .contentdivinner .contenbox .cttitle {
  float: left;
  width: 100%;
  border-bottom: 0.02667rem solid #c6c6ca;
  height: 1.06667rem;
}

.memberreport .contentdiv .contentdivinner .contenbox .cttitle div {
  float: left;
  width: 40%;
  height: 100%;
  font-size: 0.37333rem;
  font-family: DIN;
  font-weight: 700;
  color: #373c4a;
}

.memberreport .contentdiv .contentdivinner .contenbox .cttitle div:nth-child(2) {
  width: 60%;
  color: #6b728d;
  font-size: 0.32rem;
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  font-weight: 500;
}

.memberreport .contentdiv .contentdivinner .contenbox .btcontentbox {
  float: left;
  width: 100%;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}

.memberreport .contentdiv .contentdivinner .contenbox .btcontentbox .div {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
}

.memberreport .contentdiv .contentdivinner .contenbox .btcontentbox .div div {
  float: left;
  width: 100%;
  height: 0.32rem;
  font-size: 0.32rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #373c4a;
  margin-top: 0.53333rem;
}

.memberreport .contentdiv .contentdivinner .contenbox .btcontentbox .div div:nth-child(2) {
  margin-top: 0.26667rem;
}

.memberreport .contentdiv .contentdivinner .contenbox .btcontentbox .div:nth-child(2) div {
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}

.memberreport .contentdiv .contentdivinner .contenbox .btcontentbox .div:nth-child(3) div {
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
}

.memberreport .contentdiv .contentdivinner .contenbox .btcontentbox .div:nth-child(3) div:nth-child(2) {
  color: #e81d32;
}

[data-v-37fccb8e] {
  box-sizing: border-box;
  font-size: 0.37333rem;
}

[data-v-37fccb8e] .van-field__right-icon .van-icon {
  font-size: 0.58667rem;
}

.van-dialog__confirm[data-v-37fccb8e] {
  background: -webkit-linear-gradient(left, #ffdfb9, #f0a14f) !important;
  background: linear-gradient(90deg, #ffdfb9, #f0a14f) !important;
}

.main_box[data-v-37fccb8e] {
  width: 100%;
}

.main_box .head[data-v-37fccb8e] {
  position: relative;
  height: 1.17333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 0 0.4rem;
  background: #fff;
}

.main_box .head img[data-v-37fccb8e] {
  width: 0.29333rem;
  height: 0.53333rem;
}

.main_box .head[data-v-37fccb8e] > :nth-child(2) {
  position: absolute;
  font-weight: 700;
  font-size: 0.48rem;
  left: 50%;
  top: 50%;
  -webkit-transform: translate(-50%, -50%);
  -ms-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}

.main_box .head[data-v-37fccb8e] > :last-child {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.main_box .head > :last-child > span[data-v-37fccb8e] {
  font-size: 0.37333rem;
}

.main_box .head > :last-child > img[data-v-37fccb8e] {
  width: 0.45333rem;
  height: 0.45333rem;
  margin-left: 0.18667rem;
}

.main_box .main_wrap[data-v-37fccb8e] {
  height: calc(100% - 1.17333rem);
  width: 100%;
  background: #eef0f8;
  color: #1d2548;
  overflow: auto;
}

.main_box .main_wrap .pay_wrap[data-v-37fccb8e] {
  height: 1.33333rem;
  margin: 0.26667rem 0.4rem;
  padding: 0 0.4rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  border-radius: 0.13333rem;
  background: #fff;
}

.main_box .main_wrap .pay_wrap .pay_left[data-v-37fccb8e] {
  width: 0.8rem;
  height: 0.8rem;
  border-radius: 50%;
}

.main_box .main_wrap .pay_wrap .pay_right[data-v-37fccb8e] {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
  padding-left: 0.4rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}

.main_box .main_wrap .pay_wrap .pay_right span[data-v-37fccb8e] {
  line-height: 0.61333rem;
  font-size: 0.42667rem;
}

.main_box .main_wrap .pay_wrap .pay_right[data-v-37fccb8e] > :last-child {
  font-size: 0.37333rem;
  color: #6072a5;
}

.main_box .main_wrap .pay_wrap .pay_right > :last-child > i[data-v-37fccb8e] {
  margin-left: 0.8rem;
}

.main_box .main_wrap .pay_wrap[data-v-37fccb8e] > :last-child {
  width: 0.16rem;
  height: 0.26667rem;
}

.main_box .main_wrap .pay_wrap_input[data-v-37fccb8e] {
  position: relative;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  margin: 0.26667rem 0.4rem;
  height: 1.33333rem;
  border-radius: 0.13333rem;
  background-color: #fff;
}

.main_box .main_wrap .pay_wrap_input .banks_input[data-v-37fccb8e] input.van-field__control::-webkit-input-placeholder {
  color: #1d2548;
}

.main_box .main_wrap .pay_wrap_input .send_button[data-v-37fccb8e] {
  position: absolute;
  top: 50%;
  right: 0;
  margin-right: 0.37333rem;
  -webkit-transform: translateY(-50%);
  -ms-transform: translateY(-50%);
  transform: translateY(-50%);
}

.main_box .main_wrap .pay_wrap_input[data-v-37fccb8e] .van-cell:after {
  border-bottom: none;
}

.main_box .main_wrap .USDT_pay_wrap_input[data-v-37fccb8e] {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  padding: 0.26667rem;
  padding-top: 0.48rem;
  margin: 0.26667rem 0.4rem;
  height: 2.4rem;
  border-radius: 0.13333rem;
  background-color: #fff;
  font-size: 0.32rem;
}

.main_box .main_wrap .USDT_pay_wrap_input .usdt_rule_box[data-v-37fccb8e],
.main_box .main_wrap .USDT_pay_wrap_input[data-v-37fccb8e] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
}

.main_box .main_wrap .USDT_pay_wrap_input .usdt_rule_box .usdt_rule_box_protocol[data-v-37fccb8e] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}

.main_box .main_wrap .USDT_pay_wrap_input .usdt_rule_box .usdt_rule_box_protocol .usdt_rule_box_protocol_text[data-v-37fccb8e] {
  color: #2385ff;
  margin: 0 0.13333rem;
}

.main_box .main_wrap .USDT_pay_wrap_input .usdt_rule_item[data-v-37fccb8e] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  font-size: 0.37333rem;
}

.main_box .main_wrap .USDT_pay_wrap_input .usdt_rule_item .bi[data-v-37fccb8e] {
  width: 2.66667rem;
  height: 0.96rem;
  background: #eef0f8;
  border-radius: 0.13333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}

.main_box .main_wrap .USDT_pay_wrap_input .usdt_rule_item .active[data-v-37fccb8e] {
  background: #237bff;
  border: 0.02667rem solid #237bff;
  color: #fff;
}

.main_box .main_wrap .detail_wrap[data-v-37fccb8e] {
  background: #fff;
}

.main_box .main_wrap .detail_wrap .detail_first[data-v-37fccb8e] {
  padding: 0 0.4rem;
  height: 1.06667rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.main_box .main_wrap .detail_wrap .detail_first img[data-v-37fccb8e] {
  margin-left: 0.26667rem;
  width: 0.45333rem;
  height: 0.45333rem;
}

.main_box .main_wrap .detail_wrap .detail_first[data-v-37fccb8e] > :nth-child(2) {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
  text-align: right;
  margin-right: 0.13333rem;
}

.main_box .main_wrap .detail_wrap .detail_second[data-v-37fccb8e] {
  padding: 0 0.26667rem 0.26667rem 0.26667rem;
}

.main_box .main_wrap .detail_wrap .detail_second > div[data-v-37fccb8e] {
  padding: 0 0.26667rem;
  width: 9.46667rem;
  height: 1.65333rem;
  background: #eef0f8;
  border-radius: 0.13333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
}

.main_box .main_wrap .detail_wrap .detail_second > div .detail_left[data-v-37fccb8e] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}

.main_box .main_wrap .detail_wrap .detail_second > div .detail_left[data-v-37fccb8e] > :last-child {
  font-size: 0.42667rem;
  font-family: DIN;
  font-weight: 700;
  line-height: 0.66667rem;
}

.main_box .main_wrap .detail_wrap .detail_second > div .second_btn[data-v-37fccb8e] {
  width: 2.4rem;
  height: 1.06667rem;
  text-align: center;
  line-height: 1.06667rem;
  background: #2385ff;
  border-radius: 0.13333rem;
  font-size: 0.37333rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #fff;
}

.main_box .main_wrap .detail_wrap .detail_third[data-v-37fccb8e] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-flex-wrap: wrap;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  padding: 0 0.4rem;
}

.main_box .main_wrap .detail_wrap .detail_third .third_item[data-v-37fccb8e] {
  position: relative;
  width: 2.26667rem;
  padding: 0.26667rem 0;
  font-size: 0.29333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  border-bottom: 0.02667rem solid #e1e1e1;
}

.main_box .main_wrap .detail_wrap .detail_third .third_item[data-v-37fccb8e]:after {
  position: absolute;
  content: '';
  top: 50%;
  right: 0;
  width: 0.02667rem;
  height: 0.8rem;
  background: #dce1ee;
  -webkit-transform: translateY(-50%);
  -ms-transform: translateY(-50%);
  transform: translateY(-50%);
}

.main_box .main_wrap .detail_wrap .detail_third .third_item img[data-v-37fccb8e] {
  margin-left: 0.05333rem;
  width: 0.24rem;
  height: 0.24rem;
}

.main_box .main_wrap .detail_wrap .detail_third .third_item[data-v-37fccb8e] > :nth-child(2) {
  margin-top: 0.13333rem;
}

.main_box .main_wrap .detail_wrap .detail_third .third_item .third_Bounced[data-v-37fccb8e] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-justify-content: space-around;
  -ms-flex-pack: distribute;
  justify-content: space-around;
}

.main_box .main_wrap .detail_wrap .detail_third .third_item .desShow[data-v-37fccb8e] {
  min-width: 3.2rem;
  max-width: 3.73333rem;
  background-color: #000;
  position: absolute;
  margin-bottom: 2.4rem;
  border-radius: 0.16rem;
  padding-left: 0.16rem;
  padding-right: 0.16rem;
  padding-top: 0.08rem;
  padding-bottom: 0.08rem;
  line-height: 0.48rem;
  margin-left: 1.06667rem;
  z-index: 999;
  border: 0.02667rem solid #ccc;
  font-size: 0.26667rem;
  margin-right: 0.4rem;
  box-sizing: border-box;
  color: #fff;
}

.main_box .main_wrap .detail_wrap .detail_third[data-v-37fccb8e] > :last-child:after,
.main_box .main_wrap .detail_wrap .detail_third[data-v-37fccb8e] > :nth-child(4n):after {
  display: none;
}

.main_box .main_wrap .second_box[data-v-37fccb8e] {
  width: 100%;
  background: #fff;
  margin-top: 0.18667rem;
  padding: 0 0.4rem;
}

.main_box .main_wrap .second_box .input_box[data-v-37fccb8e] {
  width: 100%;
  margin-top: 0.18667rem;
  padding-top: 0.26667rem;
  border-bottom: 0.02667rem solid #e1e1e1;
}

.main_box .main_wrap .second_box .input_box[data-v-37fccb8e] > :first-child {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  margin-bottom: 0.26667rem;
}

.main_box .main_wrap .second_box .input_box[data-v-37fccb8e] > :last-child {
  position: relative;
}

.main_box .main_wrap .second_box .input_box > :last-child > input[data-v-37fccb8e] {
  position: relative;
  height: 1.06667rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #1d2548;
  padding-left: 0.4rem;
  border: none;
}

.main_box .main_wrap .second_box .input_box > :last-child > span[data-v-37fccb8e] {
  position: absolute;
  right: 0;
  top: 50%;
  width: 1.92rem;
  height: 0.66667rem;
  line-height: 0.66667rem;
  text-align: center;
  background: #eef5ff;
  border: 0.02667rem solid linear-gradient(90deg, #ffdfb9, #f0a14f);
  border-radius: 0.13333rem;
  color: #6b728d;
  -webkit-transform: translateY(-50%);
  -ms-transform: translateY(-50%);
  transform: translateY(-50%);
}

.main_box .main_wrap .second_box .input_box[data-v-37fccb8e] > :last-child:after {
  position: absolute;
  content: '￥';
  top: 50%;
  left: 0;
  -webkit-transform: translateY(-50%);
  -ms-transform: translateY(-50%);
  transform: translateY(-50%);
}

.main_box .main_wrap .second_box .foucs[data-v-37fccb8e] {
  border-bottom: 0.02667rem solid #237bff;
}

.main_box .main_wrap .second_box .quick_box[data-v-37fccb8e] {
  width: 100%;
  padding-top: 0.18667rem;
}

.main_box .main_wrap .second_box .quick_box > span[data-v-37fccb8e] {
  font-size: 0.29333rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #6072a5;
}

.main_box .main_wrap .second_box .quick_box > .quick_item[data-v-37fccb8e] {
  margin-top: 0.26667rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-flex-wrap: wrap;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}

.main_box .main_wrap .second_box .quick_box > .quick_item > span[data-v-37fccb8e] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  width: 2.05333rem;
  height: 1.06667rem;
  background: #eef0f8;
  border-radius: 0.13333rem;
  margin: 0 0.21333rem 0.21333rem 0;
  border: 0.02667rem solid #fff;
}

.main_box .main_wrap .second_box .quick_box > .quick_item[data-v-37fccb8e] > :nth-child(4n) {
  margin-right: 0;
}

.main_box .main_wrap .second_box .quick_box > .quick_item .active[data-v-37fccb8e] {
  border: 0.02667rem solid #237bff;
  background: #eef5ff;
  color: linear-gradient(90deg, #ffdfb9, #f0a14f);
}

.main_box .main_wrap .second_box .btn_wrap[data-v-37fccb8e] {
  height: 2.93333rem;
  padding: 0.26667rem 0;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-justify-content: space-around;
  -ms-flex-pack: distribute;
  justify-content: space-around;
}

.main_box .main_wrap .second_box .btn_wrap .btn[data-v-37fccb8e],
.main_box .main_wrap .second_box .btn_wrap[data-v-37fccb8e] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.main_box .main_wrap .second_box .btn_wrap .btn[data-v-37fccb8e] {
  width: 5.33333rem;
  height: 1.33333rem;
  background: #2385ff;
  border-radius: 0.13333rem;
  border: none;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  font-size: 0.45333rem;
  color: #fff;
}

.main_box .main_wrap .second_box .btn_wrap .disable[data-v-37fccb8e] {
  background-color: #ccc;
}

.main_box .main_wrap .second_box .btn_wrap .bottom_text[data-v-37fccb8e] {
  font-size: 0.29333rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #6072a5;
}

.main_box .main_wrap .description[data-v-37fccb8e] {
  padding: 0.4rem;
  font-size: 0.29333rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #1d2548;
}

.main_box .main_wrap .description span[data-v-37fccb8e] {
  line-height: 0.48rem;
}

.main_box .main_wrap .description .description_red[data-v-37fccb8e] {
  color: #ef1145;
}

.main_box .prompt_box[data-v-37fccb8e] {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  z-index: 22;
  -webkit-transition: all 1s ease-out;
  transition: all 1s ease-out;
}

.main_box .prompt_box .prompt_content[data-v-37fccb8e],
.main_box .prompt_box[data-v-37fccb8e] {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.main_box .prompt_box .prompt_content[data-v-37fccb8e] {
  position: relative;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-justify-content: space-around;
  -ms-flex-pack: distribute;
  justify-content: space-around;
  width: 7.06667rem;
  height: 10.96rem;
  padding: 0.53333rem 0;
  background: #fff;
  border-radius: 0.4rem;
  color: #1d2548;
}

.main_box .prompt_box .prompt_content .prompt_title[data-v-37fccb8e] {
  font-size: 0.42667rem;
  font-weight: 700;
}

.main_box .prompt_box .prompt_content .prompt_text[data-v-37fccb8e] {
  font-size: 0.37333rem;
}

.main_box .prompt_box .prompt_content .propmt_agree img[data-v-37fccb8e] {
  width: 0.34667rem;
  height: 0.34667rem;
}

.main_box .prompt_box .prompt_content .bottom[data-v-37fccb8e] {
  width: 3.73333rem;
  height: 1.2rem;
  text-align: center;
  line-height: 1.2rem;
  color: #fff;
  background: #2385ff;
  border-radius: 0.13333rem;
}

.main_box .prompt_box .prompt_content[data-v-37fccb8e]:after {
  position: absolute;
  content: '';
  top: 0;
  left: 50%;
  width: 3.2rem;
  height: 0.13333rem;
  background: #237bff;
  -webkit-transform: translateX(-50%);
  -ms-transform: translateX(-50%);
  transform: translateX(-50%);
}

.main_box .bottom_pop[data-v-37fccb8e] {
  color: #1d2548;
  background: rgba(0, 0, 0, 0.5);
  z-index: 22;
}

.main_box .bankList_wrap[data-v-37fccb8e] {
  position: relative;
  min-height: 1.86667rem;
  background: #fff;
  border-radius: 0.53333rem 0.53333rem 0 0;
}

.main_box .bankList_wrap .pay_item[data-v-37fccb8e] {
  width: 100%;
  height: 1.86667rem;
  background: #fff;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 0 0.4rem;
  border-bottom: 0.02667rem solid #e1e1e1;
}

.main_box .bankList_wrap .pay_item .pay_left[data-v-37fccb8e] {
  width: 1.06667rem;
  height: 1.06667rem;
  border-radius: 50%;
}

.main_box .bankList_wrap .pay_item .pay_right[data-v-37fccb8e] {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
  padding-left: 0.4rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}

.main_box .bankList_wrap .pay_item .pay_right span[data-v-37fccb8e] {
  line-height: 0.61333rem;
}

.main_box .bankList_wrap .pay_item .pay_right[data-v-37fccb8e] > :last-child {
  color: #6072a5;
}

.main_box .bankList_wrap .pay_item[data-v-37fccb8e] > :last-child {
  border-bottom: none;
}

.main_box .mask[data-v-37fccb8e]:after {
  content: '';
  width: 100%;
  height: 100%;
  background: hsla(0, 0%, 100%, 0.5);
  position: absolute;
  top: 0;
  left: 0;
}

.main_box .pay_item[data-v-37fccb8e] {
  width: 100%;
  height: 1.86667rem;
  background: #fff;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 0 0.4rem;
  border-bottom: 0.02667rem solid #e1e1e1;
}

.main_box .pay_item .pay_left[data-v-37fccb8e] {
  width: 1.06667rem;
  height: 1.06667rem;
  border-radius: 50%;
}

.main_box .pay_item .pay_right[data-v-37fccb8e] {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
  padding-left: 0.4rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}

.main_box .pay_item .pay_right span[data-v-37fccb8e] {
  line-height: 0.61333rem;
}

.main_box .pay_item .pay_right[data-v-37fccb8e] > :last-child {
  color: #6072a5;
}

.main_box .pay_item[data-v-37fccb8e] > :last-child {
  border-bottom: none;
}

.main_box .keyboard[data-v-37fccb8e] {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  color: #1d2548;
  background: rgba(0, 0, 0, 0.5);
  z-index: 22;
  -webkit-transition: opacity 1.5s linear;
  transition: opacity 1.5s linear;
}

.main_box .keyboard .password_box[data-v-37fccb8e] {
  top: 4.93333rem;
  width: 7.06667rem;
  height: 4.37333rem;
  background: #fff;
  border-radius: 0.4rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.main_box .keyboard .password_box[data-v-37fccb8e],
.main_box .keyboard .password_box[data-v-37fccb8e]:before {
  position: absolute;
  left: 50%;
  -webkit-transform: translateX(-50%);
  -ms-transform: translateX(-50%);
  transform: translateX(-50%);
}

.main_box .keyboard .password_box[data-v-37fccb8e]:before {
  content: '';
  top: 0;
  width: 3.2rem;
  height: 0.13333rem;
  background: #237bff;
}

.main_box .keyboard .password_box[data-v-37fccb8e] > :first-child {
  font-size: 0.42667rem;
  font-family: PingFang SC;
  font-weight: 500;
}

.main_box .keyboard .password_box[data-v-37fccb8e] > :last-child {
  font-size: 0.37333rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #2385ff;
}

.main_box .keyboard .password_box > div[data-v-37fccb8e] {
  margin: 0.4rem 0;
  width: 100%;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 0 0.64rem;
}

.main_box .keyboard .password_box > div > span[data-v-37fccb8e] {
  width: 0.85333rem;
  height: 0.85333rem;
  background: #ebedf2;
  border-radius: 0.13333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.main_box .keyboard .password_box > div > span span[data-v-37fccb8e] {
  display: block;
  width: 0.21333rem;
  height: 0.21333rem;
  background: #373c4a;
  border-radius: 50%;
}

.main_box .board_box[data-v-37fccb8e] {
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 5.46667rem;
  padding: 0.24rem 0;
  background: #f7f7f7;
  -webkit-transition: bottom 0.2s linear;
  transition: bottom 0.2s linear;
  z-index: 33;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}

.main_box .board_box .board_left[data-v-37fccb8e] {
  width: 7.54667rem;
  padding: 0 0.24rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -webkit-flex-wrap: wrap;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}

.main_box .board_box .board_left > span[data-v-37fccb8e] {
  width: 2.18667rem;
  height: 1.06667rem;
  font-size: 0.48rem;
  font-family: DIN;
  font-weight: 700;
  color: #373c4a;
  background: #fff;
  border-radius: 0.13333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.main_box .board_box .board_left > span[data-v-37fccb8e]:active {
  background: #dfe3ed;
}

.main_box .board_box .board_left[data-v-37fccb8e] > :nth-child(10) {
  width: 4.64rem;
}

.main_box .board_box .board_right[data-v-37fccb8e] > :first-child {
  width: 2.18667rem;
  height: 1.06667rem;
  background: #fff;
  border-radius: 0.13333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.main_box .board_box .board_right > :first-child img[data-v-37fccb8e] {
  width: 0.53333rem;
  height: 0.37333rem;
}

.main_box .board_box .board_right[data-v-37fccb8e] > :first-child:active {
  background: #dfe3ed;
}

.main_box .board_box .board_right[data-v-37fccb8e] > :last-child {
  width: 2.18667rem;
  height: 3.68rem;
  margin-top: 0.24rem;
  background: #2385ff;
  border-radius: 0.13333rem;
  font-size: 0.42667rem;
  font-family: PingFang SC;
  font-weight: 700;
  color: #fff;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.main_box .board_box .board_right[data-v-37fccb8e] > :last-child:active {
  opacity: 0.7;
}

.main_box .fadeIn[data-v-37fccb8e] {
  display: block;
}

.main_box .show[data-v-37fccb8e] {
  top: 0;
}

.main_box .close[data-v-37fccb8e] {
  top: 100%;
}

.main_box .down[data-v-37fccb8e] {
  bottom: -50%;
}

.banklistPop[data-v-37fccb8e] {
  width: 100%;
  height: 100%;
}

.banklistPop .Pophead[data-v-37fccb8e] {
  position: relative;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  height: 1.17333rem;
}

.banklistPop .Pophead > img[data-v-37fccb8e] {
  width: 0.29333rem;
  height: 0.53333rem;
  margin-left: 0.4rem;
}

.banklistPop .Pophead > span[data-v-37fccb8e] {
  position: absolute;
  left: 50%;
  top: 50%;
  font-size: 0.48rem;
  font-family: PingFang SC;
  font-weight: 700;
  color: #1d2548;
  -webkit-transform: translate(-50%, -50%);
  -ms-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
}

.banklistPop .bankcontent[data-v-37fccb8e] {
  width: 100%;
  box-sizing: border-box;
}

.banklistPop .bankcontent .inputArea[data-v-37fccb8e] {
  width: 100%;
  box-sizing: border-box;
  padding: 0 0.4rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  height: 1.06667rem;
}

.banklistPop .bankcontent .inputArea .fangIcon[data-v-37fccb8e] {
  width: 0.32rem;
  height: 0.32rem;
  margin-left: 0.13333rem;
}

.banklistPop .bankcontent .inputArea .van-field[data-v-37fccb8e] {
  margin-left: 0.26667rem;
  height: 1.06667rem;
  border: none;
  background: #f5f6fa;
  border-radius: 0.26667rem;
  padding-left: 0.26667rem;
}

.banklistPop .bankcontent .inputArea[data-v-37fccb8e] .van-field__body {
  height: 1.06667rem;
  margin-top: -0.26667rem;
}

.banklistPop .bankcontent .inputArea[data-v-37fccb8e] .van-field__body .van-field__control {
  height: 1.06667rem;
}

.banklistPop .bankcontent .inputArea .van-cell[data-v-37fccb8e]:after {
  border: none;
}

.banklistPop .bankcontent .inputArea .close[data-v-37fccb8e] {
  width: 0.53333rem;
  height: 0.53333rem;
  margin-right: 0.50667rem;
  cursor: pointer;
}

.banklistPop .bankcontent .inputArea .finish[data-v-37fccb8e] {
  font-family: PingFang-SC-Medium;
  font-size: 0.37333rem;
  margin-left: 0.26667rem;
  font-weight: 400;
  font-stretch: normal;
  line-height: 0.24rem;
  letter-spacing: 0;
  color: #4f8dfe;
  width: 1.2rem;
  cursor: pointer;
  height: 100%;
  line-height: 1.06667rem;
}

.banklistPop .bankcontent .banKlistContent[data-v-37fccb8e] {
  height: calc(100% - 2.13333rem);
  overflow: auto;
}

.banklistPop .bankcontent .banKlistContent .bank-item[data-v-37fccb8e] {
  height: 1.33333rem;
  border-bottom: 0.02667rem solid #e4e4e4;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  padding-left: 0.93333rem;
}

.banklistPop .bankcontent .banKlistContent .bank-item .banKName[data-v-37fccb8e] {
  font-family: PingFang-SC-Medium;
  font-size: 0.37333rem;
  font-weight: 400;
  font-stretch: normal;
  letter-spacing: 0;
  color: #1d2548;
}

.banklistPop .bankcontent .banKlistContent .bank-item .banKName .otherBlue[data-v-37fccb8e] {
  color: #4f8dfe;
}

.tooptip_pop[data-v-37fccb8e] {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  color: #fff;
  background: transparent;
  z-index: 22;
}

.pay_item2[data-v-37fccb8e] {
  position: relative;
  width: 2.32rem;
  margin-bottom: 0.4rem;
  height: 1.06667rem;
  margin-right: 2.5%;
  border: 0.02667rem solid #e1e1e1;
  border-radius: 0.13333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  overflow: hidden;
}

.pay_item2 image[data-v-37fccb8e] {
  width: 0.58667rem;
  height: 0.58667rem;
}

.pay_item2 text[data-v-37fccb8e] {
  color: #1d2548;
  height: 0.53333rem;
  font-size: 0.42667rem;
  word-wrap: break-word;
  word-break: break-all;
  overflow: hidden;
}

.pay_item2 .selected[data-v-37fccb8e] {
  position: absolute;
  right: -0.02667rem;
  bottom: -0.02667rem;
  width: 0.4rem;
  height: 0.4rem;
}

.pay_item2 .recommend[data-v-37fccb8e] {
  position: absolute;
  top: 0;
  right: 0;
  width: 0.82667rem !important;
  height: 0.82667rem !important;
}

.pay_itemactive[data-v-37fccb8e] {
  border: 0.02667rem solid #2385ff;
}

.pay_itemactive text[data-v-37fccb8e] {
  color: #ffdfb9;
}

.popItem {
  font-size: 0.32rem;
  padding: 0 0.13333rem;
  text-align: center;
}

.popItem > div {
  line-height: 0.42667rem !important;
}

.card_type {
  background-color: #fff;
  width: 100%;
  height: 2rem;
  border-bottom: 0.26667rem solid #f3f3f5;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  padding-left: 0.4rem;
  padding-right: 0.4rem;
  box-sizing: border-box;
}

.card_type,
.card_type .right_btns {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}

.card_type .right_btns {
  height: 1.06667rem;
}

.card_type .right_btns .jisu,
.card_type .right_btns .normal {
  width: 2.4rem;
  line-height: 1.06667rem;
  height: 1.06667rem;
  text-align: center;
  background: #fff;
  border: 0.02667rem solid #4f8dfe;
  border-radius: 0.13333rem;
  font-size: 0.37333rem;
  font-family: PingFang SC;
  color: #4f8dfe;
}

.card_type .right_btns .jisu {
  position: relative;
  margin-left: 0.26667rem;
}

.card_type .right_btns .jisu .tuijian {
  position: absolute;
  width: 0.66667rem;
  height: 0.4rem;
  right: -0.13333rem;
  top: -0.13333rem;
}

.card_type .right_btns .typeActive {
  background: #4f8dfe !important;
  color: #fff !important;
}

.jisubox {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  padding-left: 0.93333rem;
  font-size: 0.37333rem;
  font-family: PingFang SC;
  font-weight: 500;
  height: 0.56rem;
  line-height: 0.56rem;
  margin-bottom: 0.26667rem;
}

.jisubox .n_text {
  color: #333;
}

.jisubox .o_text {
  color: #f76933;
}

.jisubox .b_text {
  color: #4f8dfe;
}

.jisuYoushiPop {
  width: 7.2rem;
  min-height: 9.46667rem;
  background: #fff;
  border-radius: 0.26667rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  padding-top: 0.53333rem;
}

.jisuYoushiPop .tittle {
  font-size: 0.42667rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #2f3242;
}

.jisuYoushiPop .kuaizhao {
  width: 5.86667rem;
  height: 1.09333rem;
  margin-top: 0.4rem;
  margin-bottom: 0.4rem;
}

.jisuYoushiPop .youshi {
  width: 100%;
  padding-left: 0.64rem;
  padding-right: 0.69333rem;
  box-sizing: border-box;
  font-size: 0.32rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #2f3242;
  margin-top: 0.13333rem;
  line-height: 0.48rem;
  text-align: left;
}

.jisuYoushiPop .youshi .o_text {
  color: #f76933;
}

.jisuYoushiPop .i_know {
  width: 3.46667rem;
  height: 1.06667rem;
  line-height: 1.06667rem;
  text-align: center;
  background: #4f8dfe;
  border: 0.02667rem solid #4f8dfe;
  border-radius: 0.13333rem;
  margin-top: 0.58667rem;
  font-size: 0.37333rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #fff;
  margin-bottom: 0.69333rem;
}

.jisuYoushiPop .notip {
  width: 100%;
  height: 0.26667rem;
  margin-top: -0.26667rem;
  margin-bottom: 0.53333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  font-size: 0.32rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #2f3242;
}

.jisuYoushiPop .notip .checkbox {
  width: 0.4rem;
  height: 0.4rem;
  background: #f3f3f5;
  border: 0.02667rem solid #dbdbe7;
  border-radius: 0.08rem;
  margin-right: 0.26667rem;
}

.popularizeUrl[data-v-269c184d] {
  text-align: center;
  background-color: #fff;
  height: 100%;
  overflow: hidden;
}

.popularizeUrl .backhead[data-v-269c184d] {
  width: 100%;
  height: 1.17333rem;
  border-bottom: 0.02667rem solid #f6f6f6;
  font-size: 0.45333rem;
  color: #424653;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  position: relative;
  background: #fff;
}

.popularizeUrl .backhead img[data-v-269c184d] {
  width: 0.64rem;
  height: 0.64rem;
  position: absolute;
  left: 0.26667rem;
  top: 0.26667rem;
}

.popularizeUrl .main-content[data-v-269c184d] {
  width: 100%;
  height: 100%;
}

.popularizeUrl .main-content .content[data-v-269c184d] {
  text-align: center;
  width: 100%;
  height: 100%;
  overflow: scroll;
}

.popularizeUrl .main-content .content .bg[data-v-269c184d] {
  width: 1.6rem;
  height: 1.6rem;
  border-radius: 0.21333rem;
  margin: 0 auto;
  margin-top: 1.49333rem;
  overflow: hidden;
}

.popularizeUrl .main-content .content .bg img[data-v-269c184d] {
  width: 100%;
  height: 100%;
  background-size: cover;
}

.popularizeUrl .main-content .content .fangkuai[data-v-269c184d] {
  width: 3.46667rem;
  height: 0.26667rem;
  background-size: cover;
  margin-top: 0.58667rem;
}

.popularizeUrl .main-content .content .tittle[data-v-269c184d] {
  font-family: PingFang-SC-Bold;
  font-size: 0.37333rem;
  font-weight: 400;
  font-stretch: normal;
  letter-spacing: 0;
  color: #424653;
  margin-top: -0.37333rem;
}

.popularizeUrl .main-content .content .text[data-v-269c184d] {
  font-family: PingFang-SC-Medium;
  font-size: 0.24rem;
  font-weight: 400;
  font-stretch: normal;
  letter-spacing: 0;
  color: #9ca3bf;
  margin-top: 0.26667rem;
}

.popularizeUrl .main-content .content .agentRule[data-v-269c184d] {
  width: 100%;
  background-size: cover;
  margin-bottom: 1.2rem;
}
.van-swipe__track {
  height: 100vh;
}
</style>
