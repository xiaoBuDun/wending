<template>
  <div>
    <div class="login transitionBody">
      <div class="toptipscontent"><div class="tipstext">密码错误，请重新输入</div></div>
      <div class="video">
        <div class="iiss">
          <div class="uuusdd">
            <!----><img src="/static/img/Loginlogo.244b0425.png" class="c7lglg" /><!----><!---->
            <div class="lgbox" :style="{display: infoType==1?'none':'block'}">
              <div class="leftct">
                <!---->
                <div class="lgttit"><div>账户登录</div></div>
                <div class="input first">
                  <img
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAhFBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8g2+bRAAAAK3RSTlMA+wXgPCMdCIbbunpcCvKMVb+IcWtlWEO0mmH25MozLLJUIBUR06WYhU0YDfRYagAAAXRJREFUSMel1tmSgjAQBdBrSGRHcMN93Gbt//+/qWIsJ+RGkPI8JgZsutMJPMwpSuKiiJPoZNBP6aO0HLVCl3A2EjKahXho8beAFy3gNw7koWAMj6V0WoJE0iOCYy291miZyBMmPXH0xDOWJ/1/t0CeFOBmTlPVQQF5zY+ao5FTzje4+aQ6yJvxlFfcfYgjbWrXfcnerlN3cqQAaHEcYKG/UANYiaNV6m/iSACIC7YfmlYw3Us4ywYljV1gqWm6RORJlyWh6Skq4XTZ0ZMKOyH7e0+5FEJiiEds0NBbYQXEa5/pehaIeJfshAXZOQTycxYLi1Hx2MEK/90TfsQfsSWleUolNcYNpdJ4ukhn9zFOWe7AVNEuS6f4NTy+3eLXziNYKJba3cjwcjcyUlrS8ZaUmtIGHpld5dz6vq5wXFPaS8Ma7PA2PviwyF44kgYcfIOPV5L1xPHyVaH/QvLStYcp7RweK63QS5lymgTbbZBMS+P5/S+5bgGXHAaeZAAAAABJRU5ErkJggg=="
                    class="icos"
                  /><input type="text" v-model="loginInfo.name" maxlength="20" placeholder="请输入账号" />
                </div>
                <div class="input">
                  <img
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAb1BMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8v0wLRAAAAJHRSTlMA/QQdCCOG4LpVRdy0eGo89PGMWOy+mpKIcWVcLg/kxatNJhVN8KnyAAABYElEQVRIx52W2ZKCMBBFL4EAYRNUFLdx6///xplQZTmmG7E9T1bhyaVDZ4GAdWledm2Zp85iHrOo6IVqYd4KyS4iRrRLpo39KAjSHjJxRpNksWSs6C0rbqQ0QxoaG5pl82os6QOWijqEemL6kOe8ZZ8q2cNoiLGNfTivsMFIwr752j4adB32QQJPzYwTHpxCpx57l4Uc8eQYxvi+XoRGPg5/PVzHsDx4WgCopBDroyPrY4QBKcRXeCHPxU8OBRhYpuCPjjwdhCFvcKLCfj5xSLXKgJ4tCobZ0j96/AQJjDCpBGmV9gtl8sVMbKZerJeVe0fdXVR6pLLiJ2krKgOcrNS+0UXFwcqKOdM5EZUbICsoqJDLN0ClU3K/xHRKES5kyAQLGbVGqdmmNKdECdv6GtFo2HPNBqvfxtWHxUF/JOkPvi+OV8ZBUYf6qqC/kOivPfrLlWxZN+Rl25b54Kzw/1+e787On4n7rAAAAABJRU5ErkJggg=="
                    class="icos"
                  /><input maxlength="16" v-model="loginInfo.password" placeholder="请输入密码" :type="psw1?'password':'text'" />
                  <img
                  v-show="psw1"
                  @click="psw1=!psw1"
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAUCAMAAADImI+JAAAAgVBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9d3yJTAAAAKnRSTlMADAXp2fgPCPQ6Hu3gJiMaEriUhH95cmxfQz80FbCcaFpMSd7Ix6iGUC/4UHRPAAAA90lEQVQoz4XR63KCMBAF4EMiYMJFBARBatXe9/0fsOxmmo4l0u9PFmbZ5ATAFin+kyRAS0QjVhUZUQ9Nsx1WRNu5I8OFG3WEh9INdzwDe17z5OE86dsDUFJtvxBUatkxldkvxOrA9upALKv8dNH8yTR1Mf2cy8d39MdoIwWoyJo2929LiJ7WucycWsK8h1ueYrcAVoq3CFOzbGsqJK9SVRh5ObiMx/u2owJruT5hmrc9wZHLuJjbzcgnHRwT80TshhSO4vNsIPjGYgUnHe4v7pPHDBBXrq8Iyzn9YvpSwUN6wOn4qUSIoZn/4YnLGlTrs4VXnnWNX9/VGi8XqTJjFwAAAABJRU5ErkJggg=="
                    class="eyes"
                  />
                  <img
                  v-show="!psw1"
                  @click="psw1=!psw1"
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAZCAMAAAB0BpxXAAAAeFBMVEUAAAD////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////GqOSsAAAAJ3RSTlMA7BAKhyUM9zgGb2hKIBv64decgCsU9dqwpF1PNOXcyJJ8dkRCt0YN4HguAAABIElEQVQ4y4XS6XaDIBAF4CsqilusaxLNnpb3f8My6DSacOr3xxm44ugRC1evyl9dXnlXOMXakNxJ6mK45LSVcJdQF8LpbLYibiLTlHDLtPED60l1hqX24S9P6WH1ptzxuv8oTM48jme+a+MYZ1l8pOrOb9lp3WKkpRoWbS+kCqSmekShyUVA1Dv9LhCQF1sJYG+L6KCd9tF0gZHqTSms0OMFL3jmUgFKFvHt9Lca8tt/zRMVWBHJ9NxSrHKVxAd1m46ckjbXjXDgsU4KQGXvaQHmN42/6Hra/wYGPpsFdlzueLIUZ7rkAJu/5wFgsqOjkK7/klDPwvWcCVCEPl4SDiZYkALvAg7W+N/AwWEjqOZfaKewoZmCDTaJoCyDz+F/AXo5NRlnyiekAAAAAElFTkSuQmCC"
                    class="eyes"
                  />
                </div>
                <div class="input" style="display: none">
                  <img
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAe1BMVEUAAAD////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////NgkbwAAAAKHRSTlMABPmH4SYJtVlV9N3AukUjEIxxOx3Nn5qEeWtjUz03Lxvksl7qZhUSdN240gAAAYFJREFUSMeVltu2giAURTdeMi+pZZmVaffW/3/hGZ5yILDVmG86mCC4WUAMWe2u4iiKV26d0TzifIPC7SwmhcXGgYGzWYwbJ4xwIp6Lh1G8C2csMcnSNFzM4OrGHrPsVWONH1hbzIOZzxY/sqUeDz/i9cYRDMk7gcnxWyUwcbr/HTow+NTOATpBKqhDpAE0Dv/vHUiapvVzGpL7bdMMhu86KzCAeCBJiSiwU1bdo50CQZmt4lM4rQhDCcmdVDY7Q3EpmVAu8c4cJaHruJKiM3QlJowqFbwFmUrEKUXSNS3hvIlTuA8rEbV0AwrilJidfgU85L7Vp68t8ktm4EMG60td5FBR7v1iDT9LbRNqBXOlL+2OJJ5aMARtGJM7hghZ/LITDR/Qir+AguPrhpoAqdzIkloxaq1HwcZFkMudH5hxwYdSlX+Eig8lPvpKn/ySiz77gLWPcfvDwv5Isj/47I9X+0Pc+qqwJZ4nRnjaX3tmLlcBFALtcsVbWdhf4cKMaf8HlqbmqmWJTfIAAAAASUVORK5CYII="
                    class="icos"
                  /><input type="text" placeholder="验证码" /><img src="https://gzapist.jjjxjs.com/api/v1/captcha?timestamp=1717832937882509&amp;token=WhqxJp8%2Boz5m6OQRxjTJYnEVOgEdCbb9Lom7sHHgJD0%2FqwXIDvBp86WntPQgeU9o&amp;device=h5" class="yzm" />
                </div>
                <div class="optionbox">
                  <div class="left" @click="psw3=!psw3">
                    <img
                    v-show="psw3"
                      src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAMAAADXqc3KAAAANlBMVEUAAAD////////////////////////////////////////////////////////////////////xY8b8AAAAEXRSTlMAbAYW6IZZOMwe8mgx9WbKtSl6OrQAAACLSURBVCjPdZJbEsMgDAOFgUBebff+l+00UwYmxPspYcC29MdKfm/pk4tpxMJJIwxWTBCiJIsvSGvTDwj9VIBDFyssGljgqrHU9O4ku0qDRppkYLrz0wq7JnaKMnE2IlkVPUDV9mxsruFe5T7uf9dATw16I3GH6I3dW9S0WrXV9jAwhaHHp55n7fH5AqBlB1rqnqEcAAAAAElFTkSuQmCC"
                    /><img
                     v-show="!psw3"
                    
                      src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAMAAADXqc3KAAAAYFBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////98JRy6AAAAH3RSTlMABPvoOMtsH/KGhRj12jMvxbWsmZNzW6OMZEslGhEJpBQmTQAAAMBJREFUKM+FUukagyAMCwqo6DzmsXu8/1uudAjMXfkDX9qmNBQeQlaqzAcjBVIInVmPTCehOrcJ8mLlO58eilowisCHCNeIqBPVXB9tP0BTwVZo115JTEBu+BMw0iFhXtNrYO8uBirlR2o68E2h5MRnowUun1FyYMKtp4aS+KP1AZbqiJkbN9XCLEtV7jgT52a6hG7GP3fGxgS5DnhwBVN0SwRL1B1Fakmsz+s+MfGb7b8/6v1r/yxDXJ+mUVVYnwfJbyqRY3gbyQAAAABJRU5ErkJggg=="
                    />
                    <div>记住密码</div>
                  </div>
                  <div class="right">忘记密码</div>
                </div>
                <div id="j-popup" class="loginbtn" style="display: none">登录</div>
                <div class="loginbtn" :style="{opacity:loginInfo.name&&loginInfo.password?1:0.5}" @click="login">登录</div>
                <div class="tips" @click="go()">跳过登录，先去逛逛</div>
              </div>
              <div class="rightct" @click="changInfoType(1)">
                <img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAgVBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9d3yJTAAAAKnRSTlMA+wUJHYUk9OC5s1Uq3uPbyL+jmnFrWD0XDIx5XEdC6IhlTjsSMH/TdDd+enTrAAABuklEQVRIx6WW6XaCMBCFE/Z9EwQEAevSdt7/AQtCT3ohitj7w4M5+SAzczMJk8hwdTs0zdDWXYOtS8kdAjm58hRQU04L8VR9TJwEgNDpAaBZ9FCWJiP29FT7JaHTivQ5saNV7ZA40As6rMSxEo9GL0rkzXoVsX6JbJ6boh/0HBmTTS7hWGqPjfqQ+WD0ToWjx6elqu7exY+0Iiul7DODr884dmNCkYRp+vFZmDkTSiWI3Y8TyhCENAGkMINQhSDEmvGdLg4EYD0Z4s4zGa0iHYsXNhI6ypCYBYTigriQTCF+G6t/kyImIOgxg8g+F8V1N0cCyWtGJfx72k4tLiymhcaJHl2HauZDUBzCX9o1HZEwGX79aL6junkpyZ5CKej+EETz3LlomM9GZZMaKtk1SbiZJDXU1IB/B7Ckyva+z7nvOzBJAfOXTMgjTSxM/bNwtCucG1RNCDqnwY2MLZdfhv2fDVNa3MiskiOKFZbTkwPtApqSBoxqm3XZA02LTQkLFX8dvaJUJkRbOiPb3mDfaOObD4t6+5G0/eB773hF1etxbL8qbL+QbL/2/P9yhZThdrZvmr7duYZk/g/AMvkt7bvEFwAAAABJRU5ErkJggg=="
                />新用户注册
              </div>
            </div>
            <div class="lgbox regbox" :style="{display: infoType==0?'none':'block'}">
              <div class="rightct" @click="changInfoType(0)">
                <img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAhFBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8g2+bRAAAAK3RSTlMA+wXgPCMdCIbbunpcCvKMVb+IcWtlWEO0mmH25MozLLJUIBUR06WYhU0YDfRYagAAAXRJREFUSMel1tmSgjAQBdBrSGRHcMN93Gbt//+/qWIsJ+RGkPI8JgZsutMJPMwpSuKiiJPoZNBP6aO0HLVCl3A2EjKahXho8beAFy3gNw7koWAMj6V0WoJE0iOCYy291miZyBMmPXH0xDOWJ/1/t0CeFOBmTlPVQQF5zY+ao5FTzje4+aQ6yJvxlFfcfYgjbWrXfcnerlN3cqQAaHEcYKG/UANYiaNV6m/iSACIC7YfmlYw3Us4ywYljV1gqWm6RORJlyWh6Skq4XTZ0ZMKOyH7e0+5FEJiiEds0NBbYQXEa5/pehaIeJfshAXZOQTycxYLi1Hx2MEK/90TfsQfsSWleUolNcYNpdJ4ukhn9zFOWe7AVNEuS6f4NTy+3eLXziNYKJba3cjwcjcyUlrS8ZaUmtIGHpld5dz6vq5wXFPaS8Ma7PA2PviwyF44kgYcfIOPV5L1xPHyVaH/QvLStYcp7RweK63QS5lymgTbbZBMS+P5/S+5bgGXHAaeZAAAAABJRU5ErkJggg=="
                />返回登录
              </div>
              <div class="leftct">
                <!---->
                <div class="input" style="display: none">
                  <img
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAe1BMVEUAAAD////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////NgkbwAAAAKHRSTlMABPmH4SYJtVlV9N3AukUjEIxxOx3Nn5qEeWtjUz03Lxvksl7qZhUSdN240gAAAYFJREFUSMeVltu2giAURTdeMi+pZZmVaffW/3/hGZ5yILDVmG86mCC4WUAMWe2u4iiKV26d0TzifIPC7SwmhcXGgYGzWYwbJ4xwIp6Lh1G8C2csMcnSNFzM4OrGHrPsVWONH1hbzIOZzxY/sqUeDz/i9cYRDMk7gcnxWyUwcbr/HTow+NTOATpBKqhDpAE0Dv/vHUiapvVzGpL7bdMMhu86KzCAeCBJiSiwU1bdo50CQZmt4lM4rQhDCcmdVDY7Q3EpmVAu8c4cJaHruJKiM3QlJowqFbwFmUrEKUXSNS3hvIlTuA8rEbV0AwrilJidfgU85L7Vp68t8ktm4EMG60td5FBR7v1iDT9LbRNqBXOlL+2OJJ5aMARtGJM7hghZ/LITDR/Qir+AguPrhpoAqdzIkloxaq1HwcZFkMudH5hxwYdSlX+Eig8lPvpKn/ySiz77gLWPcfvDwv5Isj/47I9X+0Pc+qqwJZ4nRnjaX3tmLlcBFALtcsVbWdhf4cKMaf8HlqbmqmWJTfIAAAAASUVORK5CYII="
                    class="icos"
                  /><input type="number" maxlength="6" placeholder="请输入短信验证码" />
                  <div class="duanxin_yzm">获取验证码</div>
                </div>
                <div class="input">
                  <img
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAhFBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8g2+bRAAAAK3RSTlMA+wXgPCMdCIbbunpcCvKMVb+IcWtlWEO0mmH25MozLLJUIBUR06WYhU0YDfRYagAAAXRJREFUSMel1tmSgjAQBdBrSGRHcMN93Gbt//+/qWIsJ+RGkPI8JgZsutMJPMwpSuKiiJPoZNBP6aO0HLVCl3A2EjKahXho8beAFy3gNw7koWAMj6V0WoJE0iOCYy291miZyBMmPXH0xDOWJ/1/t0CeFOBmTlPVQQF5zY+ao5FTzje4+aQ6yJvxlFfcfYgjbWrXfcnerlN3cqQAaHEcYKG/UANYiaNV6m/iSACIC7YfmlYw3Us4ywYljV1gqWm6RORJlyWh6Skq4XTZ0ZMKOyH7e0+5FEJiiEds0NBbYQXEa5/pehaIeJfshAXZOQTycxYLi1Hx2MEK/90TfsQfsSWleUolNcYNpdJ4ukhn9zFOWe7AVNEuS6f4NTy+3eLXziNYKJba3cjwcjcyUlrS8ZaUmtIGHpld5dz6vq5wXFPaS8Ma7PA2PviwyF44kgYcfIOPV5L1xPHyVaH/QvLStYcp7RweK63QS5lymgTbbZBMS+P5/S+5bgGXHAaeZAAAAABJRU5ErkJggg=="
                    class="icos"
                  /><input type="text" maxlength="20" placeholder="请输入账号" v-model="registerInfo.name" />
                </div>
                <div class="input">
                  <img
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAb1BMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8v0wLRAAAAJHRSTlMA/QQdCCOG4LpVRdy0eGo89PGMWOy+mpKIcWVcLg/kxatNJhVN8KnyAAABYElEQVRIx52W2ZKCMBBFL4EAYRNUFLdx6///xplQZTmmG7E9T1bhyaVDZ4GAdWledm2Zp85iHrOo6IVqYd4KyS4iRrRLpo39KAjSHjJxRpNksWSs6C0rbqQ0QxoaG5pl82os6QOWijqEemL6kOe8ZZ8q2cNoiLGNfTivsMFIwr752j4adB32QQJPzYwTHpxCpx57l4Uc8eQYxvi+XoRGPg5/PVzHsDx4WgCopBDroyPrY4QBKcRXeCHPxU8OBRhYpuCPjjwdhCFvcKLCfj5xSLXKgJ4tCobZ0j96/AQJjDCpBGmV9gtl8sVMbKZerJeVe0fdXVR6pLLiJ2krKgOcrNS+0UXFwcqKOdM5EZUbICsoqJDLN0ClU3K/xHRKES5kyAQLGbVGqdmmNKdECdv6GtFo2HPNBqvfxtWHxUF/JOkPvi+OV8ZBUYf6qqC/kOivPfrLlWxZN+Rl25b54Kzw/1+e787On4n7rAAAAABJRU5ErkJggg=="
                    class="icos"
                  /><input maxlength="16" placeholder="请输入密码" v-model="registerInfo.password" :type="psw2?'password':'text'" />
                  <img
                  v-show="psw2"
                  @click="psw2=!psw2"
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAUCAMAAADImI+JAAAAgVBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9d3yJTAAAAKnRSTlMADAXp2fgPCPQ6Hu3gJiMaEriUhH95cmxfQz80FbCcaFpMSd7Ix6iGUC/4UHRPAAAA90lEQVQoz4XR63KCMBAF4EMiYMJFBARBatXe9/0fsOxmmo4l0u9PFmbZ5ATAFin+kyRAS0QjVhUZUQ9Nsx1WRNu5I8OFG3WEh9INdzwDe17z5OE86dsDUFJtvxBUatkxldkvxOrA9upALKv8dNH8yTR1Mf2cy8d39MdoIwWoyJo2929LiJ7WucycWsK8h1ueYrcAVoq3CFOzbGsqJK9SVRh5ObiMx/u2owJruT5hmrc9wZHLuJjbzcgnHRwT80TshhSO4vNsIPjGYgUnHe4v7pPHDBBXrq8Iyzn9YvpSwUN6wOn4qUSIoZn/4YnLGlTrs4VXnnWNX9/VGi8XqTJjFwAAAABJRU5ErkJggg=="
                    class="eyes"
                  />
                  <img
                  v-show="!psw2"
                  @click="psw2=!psw2"
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAZCAMAAAB0BpxXAAAAeFBMVEUAAAD////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////GqOSsAAAAJ3RSTlMA7BAKhyUM9zgGb2hKIBv64decgCsU9dqwpF1PNOXcyJJ8dkRCt0YN4HguAAABIElEQVQ4y4XS6XaDIBAF4CsqilusaxLNnpb3f8My6DSacOr3xxm44ugRC1evyl9dXnlXOMXakNxJ6mK45LSVcJdQF8LpbLYibiLTlHDLtPED60l1hqX24S9P6WH1ptzxuv8oTM48jme+a+MYZ1l8pOrOb9lp3WKkpRoWbS+kCqSmekShyUVA1Dv9LhCQF1sJYG+L6KCd9tF0gZHqTSms0OMFL3jmUgFKFvHt9Lca8tt/zRMVWBHJ9NxSrHKVxAd1m46ckjbXjXDgsU4KQGXvaQHmN42/6Hra/wYGPpsFdlzueLIUZ7rkAJu/5wFgsqOjkK7/klDPwvWcCVCEPl4SDiZYkALvAg7W+N/AwWEjqOZfaKewoZmCDTaJoCyDz+F/AXo5NRlnyiekAAAAAElFTkSuQmCC"
                    class="eyes"
                  />
                </div>
                <!----><!---->
                <div class="input" style="">
                  <img
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAe1BMVEUAAAD////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////NgkbwAAAAKHRSTlMABPmH4SYJtVlV9N3AukUjEIxxOx3Nn5qEeWtjUz03Lxvksl7qZhUSdN240gAAAYFJREFUSMeVltu2giAURTdeMi+pZZmVaffW/3/hGZ5yILDVmG86mCC4WUAMWe2u4iiKV26d0TzifIPC7SwmhcXGgYGzWYwbJ4xwIp6Lh1G8C2csMcnSNFzM4OrGHrPsVWONH1hbzIOZzxY/sqUeDz/i9cYRDMk7gcnxWyUwcbr/HTow+NTOATpBKqhDpAE0Dv/vHUiapvVzGpL7bdMMhu86KzCAeCBJiSiwU1bdo50CQZmt4lM4rQhDCcmdVDY7Q3EpmVAu8c4cJaHruJKiM3QlJowqFbwFmUrEKUXSNS3hvIlTuA8rEbV0AwrilJidfgU85L7Vp68t8ktm4EMG60td5FBR7v1iDT9LbRNqBXOlL+2OJJ5aMARtGJM7hghZ/LITDR/Qir+AguPrhpoAqdzIkloxaq1HwcZFkMudH5hxwYdSlX+Eig8lPvpKn/ySiz77gLWPcfvDwv5Isj/47I9X+0Pc+qqwJZ4nRnjaX3tmLlcBFALtcsVbWdhf4cKMaf8HlqbmqmWJTfIAAAAASUVORK5CYII="
                    class="icos"
                  /><input type="text" maxlength="4" placeholder="验证码" v-model="registerInfo.code" /><img style="cursor: pointer" :src="`/static/image/yzm/${imgLis[index]}.png`" @click="changIndex" alt="获取验证码..." class="yzm" />
                </div>
                <div id="j-popup-reg" class="loginbtn" style="opacity: 0.5; display: none">注册</div>
                <div @click="register" class="loginbtn" :style="{opacity: registerInfo.name&&registerInfo.password&&registerInfo.code?1:0.5}">注册</div>
              </div>
            </div>
            <div class="botnav">
              <div style="visibility: hidden">切换线路</div>
              <div @click="$parent.openKefu">联系客服</div>
            </div>
          </div>
        </div>
      </div>
      <!---->
      <div><!----><!----></div>
      <div id="captcha" class="captcha" style="display: none"><input type="hidden" name="NECaptchaValidate" value="" class="yidun_input" /></div>
      <div class="van-number-keyboard" style="display: none">
        <div class="van-number-keyboard__body">
          <div class="van-number-keyboard__keys">
            <div class="van-key__wrapper"><div role="button" tabindex="0" class="van-key">1</div></div>
            <div class="van-key__wrapper"><div role="button" tabindex="0" class="van-key">2</div></div>
            <div class="van-key__wrapper"><div role="button" tabindex="0" class="van-key">3</div></div>
            <div class="van-key__wrapper"><div role="button" tabindex="0" class="van-key">4</div></div>
            <div class="van-key__wrapper"><div role="button" tabindex="0" class="van-key">5</div></div>
            <div class="van-key__wrapper"><div role="button" tabindex="0" class="van-key">6</div></div>
            <div class="van-key__wrapper"><div role="button" tabindex="0" class="van-key">7</div></div>
            <div class="van-key__wrapper"><div role="button" tabindex="0" class="van-key">8</div></div>
            <div class="van-key__wrapper"><div role="button" tabindex="0" class="van-key">9</div></div>
            <div class="van-key__wrapper">
              <div role="button" tabindex="0" class="van-key">
                <svg viewBox="0 0 30 24" xmlns="http://www.w3.org/2000/svg" class="van-key__collapse-icon">
                  <path
                    d="M25.877 12.843h-1.502c-.188 0-.188 0-.188.19v1.512c0 .188 0 .188.188.188h1.5c.187 0 .187 0 .187-.188v-1.511c0-.19 0-.191-.185-.191zM17.999 10.2c0 .188 0 .188.188.188h1.687c.188 0 .188 0 .188-.188V8.688c0-.187.004-.187-.186-.19h-1.69c-.187 0-.187 0-.187.19V10.2zm2.25-3.967h1.5c.188 0 .188 0 .188-.188v-1.7c0-.19 0-.19-.188-.19h-1.5c-.189 0-.189 0-.189.19v1.7c0 .188 0 .188.19.188zm2.063 4.157h3.563c.187 0 .187 0 .187-.189V4.346c0-.19.004-.19-.185-.19h-1.69c-.187 0-.187 0-.187.188v4.155h-1.688c-.187 0-.187 0-.187.189v1.514c0 .19 0 .19.187.19zM14.812 24l2.812-3.4H12l2.813 3.4zm-9-11.157H4.31c-.188 0-.188 0-.188.19v1.512c0 .188 0 .188.188.188h1.502c.187 0 .187 0 .187-.188v-1.511c0-.19.01-.191-.189-.191zm15.937 0H8.25c-.188 0-.188 0-.188.19v1.512c0 .188 0 .188.188.188h13.5c.188 0 .188 0 .188-.188v-1.511c0-.19 0-.191-.188-.191zm-11.438-2.454h1.5c.188 0 .188 0 .188-.188V8.688c0-.187 0-.187-.188-.189h-1.5c-.187 0-.187 0-.187.189V10.2c0 .188 0 .188.187.188zM27.94 0c.563 0 .917.21 1.313.567.518.466.748.757.748 1.51v14.92c0 .567-.188 1.134-.562 1.512-.376.378-.938.566-1.313.566H2.063c-.563 0-.938-.188-1.313-.566-.562-.378-.75-.945-.75-1.511V2.078C0 1.51.188.944.562.567.938.189 1.5 0 1.875 0zm-.062 2H2v14.92h25.877V2zM5.81 4.157c.19 0 .19 0 .19.189v1.762c-.003.126-.024.126-.188.126H4.249c-.126-.003-.126-.023-.126-.188v-1.7c-.187-.19 0-.19.188-.19zm10.5 2.077h1.503c.187 0 .187 0 .187-.188v-1.7c0-.19 0-.19-.187-.19h-1.502c-.188 0-.188.001-.188.19v1.7c0 .188 0 .188.188.188zM7.875 8.5c.187 0 .187.002.187.189V10.2c0 .188 0 .188-.187.188H4.249c-.126-.002-.126-.023-.126-.188V8.625c.003-.126.024-.126.188-.126zm7.875 0c.19.002.19.002.19.189v1.575c-.003.126-.024.126-.19.126h-1.563c-.126-.002-.126-.023-.126-.188V8.625c.002-.126.023-.126.189-.126zm-6-4.342c.187 0 .187 0 .187.189v1.7c0 .188 0 .188-.187.188H8.187c-.126-.003-.126-.023-.126-.188V4.283c.003-.126.024-.126.188-.126zm3.94 0c.185 0 .372 0 .372.189v1.762c-.002.126-.023.126-.187.126h-1.75C12 6.231 12 6.211 12 6.046v-1.7c0-.19.187-.19.187-.19z"
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="van-key__wrapper"><div role="button" tabindex="0" class="van-key">0</div></div>
            <div class="van-key__wrapper">
              <div role="button" tabindex="0" class="van-key van-key--delete">
                <svg viewBox="0 0 32 22" xmlns="http://www.w3.org/2000/svg" class="van-key__delete-icon">
                  <path
                    d="M28.016 0A3.991 3.991 0 0132 3.987v14.026c0 2.2-1.787 3.987-3.98 3.987H10.382c-.509 0-.996-.206-1.374-.585L.89 13.09C.33 12.62 0 11.84 0 11.006c0-.86.325-1.62.887-2.08L9.01.585A1.936 1.936 0 0110.383 0zm0 1.947H10.368L2.24 10.28c-.224.226-.312.432-.312.73 0 .287.094.51.312.729l8.128 8.333h17.648a2.041 2.041 0 002.037-2.04V3.987c0-1.127-.915-2.04-2.037-2.04zM23.028 6a.96.96 0 01.678.292.95.95 0 01-.003 1.377l-3.342 3.348 3.326 3.333c.189.188.292.43.292.679 0 .248-.103.49-.292.679a.96.96 0 01-.678.292.959.959 0 01-.677-.292L18.99 12.36l-3.343 3.345a.96.96 0 01-.677.292.96.96 0 01-.678-.292.962.962 0 01-.292-.68c0-.248.104-.49.292-.679l3.342-3.348-3.342-3.348A.963.963 0 0114 6.971c0-.248.104-.49.292-.679A.96.96 0 0114.97 6a.96.96 0 01.677.292l3.358 3.348 3.345-3.348A.96.96 0 0123.028 6z"
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!----><!---->
    </div>
  </div>
</template>
<script>
export default {
  name: 'login',
  data() {
    return {
      registerInfo: {},
      loginInfo: {},
      imgLis: ['2PYL', '6AQ5', '8PHD', '21I7', '69HM', 'ACWA', 'DUZ7', 'IY98', 'K647', 'M52T', 'NY52', 'NZFA', 'SN76', 'SP4D', 'VAEO', 'YFQM', 'ZZU5', '7GQT', 'LFW3', 'NU2T', 'UAE3'],
      index: 0,
      infoType: 0, //0 是登陆 1是注册
      psw1: true,
      psw2: true,
      psw3: true,
      pid: '',
    };
  },
  created() {
    let that = this;
    var query = that.$route.query;
    if (query.type) {
      that.infoType = query.type;
    }
    if (query.pid) {
      that.pid = query.pid;
    }
    that.changIndex();
  },
  methods: {
    changPsw(name) {
      this[name] = !this[name];
    },
    changInfoType(type) {
      if(type==1){
        this.$router.push('reg')
        return
      }
      let that = this;
      if (that.infoType == type) {
        return;
      }
      that.infoType = type;
      that.changIndex();
      that.loginInfo = {};
      that.registerInfo = {};
      this.psw1 = true;
      this.psw2 = true;
      this.psw3 = true;
    },
    changIndex() {
      this.index = parseInt(20 * Math.random());
    },
    register() {
      let that = this;

      let info = that.registerInfo;
      console.log(info);
      if (!info.name || info.name.length < 6) {
        that.$parent.showTost(0, ' 用户名长度6~16位，以字母或数字组合！');
        return;
      }
      if (!info.password || info.password.length < 6) {
        that.$parent.showTost(0, '请输入正确的密码长度，最少6位！');
        return;
      }
      // if (!info.confirmPass || info.confirmPass != info.password) {
      //   that.$parent.showTost(0, '两次密码不一致！');
      //   return;
      // }
      // if (!info.realname || info.realname.length < 2) {
      //   that.$parent.showTost(0, '请输入您的真实姓名!');
      //   return;
      // }

      // if (!info.paypassword || info.paypassword.length < 6) {
      //   that.$parent.showTost(0, '请输入正确的支付密码长度，最少6位！');
      //   return;
      // }
      // let code = that.registerInfo.code;
      // if (!code) {
      //   that.$parent.showTost(0, '请输入验证码！');

      //   return;
      // }
      // if (code.toUpperCase() != that.imgLis[that.index]) {
      //   that.$parent.showTost(0, '验证码错误！');
      //   that.registerInfo.code = null;
      //   that.changIndex();
      //   return;
      // }
      that.$parent.showLoading();
      if (that.pid) {
        info.pid = that.pid;
      }
      console.log(info);
      that.$apiFun.register(info).then(res => {
        that.$parent.showTost(1, res.message);
        if (res.code == 200) {
          sessionStorage.setItem('token', res.data.api_token);
          that.$store.commit('changToken');
          that.$parent.getUserInfo();
          that.$parent.openDaoTime();

          that.$parent.goNav('/');
        }
        that.$parent.hideLoading();
      });
    },
    go(){
      this.$router.push('/')
    },
    login() {
      let that = this;
      let info = that.loginInfo;
      if (!info.name || !info.password) {
        that.$parent.showTost(0, '请输入您的账号和密码！');
        return;
      }
      // let code = that.loginInfo.code;
      // if (!code) {
      //   that.$parent.showTost(0, '请输入验证码！');

      //   return;
      // }
      // if (code.toUpperCase() != that.imgLis[that.index]) {
      //   that.$parent.showTost(0, '验证码错误！');
      //   that.loginInfo.code = null;
      //   that.changIndex();
      //   return;
      // }

      that.$parent.showLoading();
      that.$apiFun.login(info).then(res => {
        if (res.code !== 200) {
          that.$parent.showTost(0, res.message);
          that.$parent.hideLoading();
        }
        if (res.code === 200) {
          sessionStorage.setItem('token', res.data.api_token);
          that.$store.commit('changToken');
          that.$parent.getUserInfo();
          that.$parent.openDaoTime();

          that.$parent.goNav('/');
        }
        that.$parent.hideLoading();
      });
    },
  },
  mounted() {
    let that = this;
  },
  updated() {
    let that = this;
  },
  beforeDestroy() {},
};
</script>
<style lang="scss" scoped>
.login {
  background: url(/static/img/bgimg.c7a960a1.jpg) no-repeat;
  width: 100%;
  height: 100%;
  position: fixed;
  background-size: 100% 100%;
}
.login div {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.login div::-webkit-scrollbar {
  display: none;
  width: 0;
  background: transparent;
}
.login .toptipscontent {
  float: left;
  width: 100%;
  height: 1.72rem;
  background: #e45c68;
  position: fixed;
  top: -1.73333rem;
  left: 0;
  z-index: 400;
}
.login .toptipscontent .tipstext {
  float: left;
  width: 100%;
  font-size: 0.37333rem;
  height: 0.4rem;
  text-align: center;
  line-height: 0.4rem;
  color: #fff;
  margin-top: 1.06667rem;
}
.login div {
  font-weight: 700;
}
.login .iiss {
  overflow-x: hidden;
  overflow-y: scroll;
}
.login .iiss,
.login .iiss .uuusdd {
  float: left;
  width: 100%;
  height: 100%;
}
.login div {
  box-sizing: border-box;
}
.login .topDownLoda {
  width: 2rem;
  height: 0.85333rem;
  position: absolute;
  float: left;
  top: 0.85333rem;
  right: 0.4rem;
}
.login .c7lglg {
  height: 2.21333rem;
  position: absolute;
  float: left;
  top: 2.98667rem;
  left: 2.18667rem;
}
.login .fuHua28Net {
  height: 0.61333rem;
  position: absolute;
  float: left;
  top: 5.73333rem;
  left: 2.4rem;
}
.login .regTypeByPhoneText {
  top: 6.18667rem;
  -webkit-box-pack: left;
  -webkit-justify-content: left;
  -ms-flex-pack: left;
  justify-content: left;
  font-size: 0.26667rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #fff;
}
.login .lgbox,
.login .regTypeByPhoneText {
  width: 9.2rem;
  z-index: 200;
  left: 0.4rem;
  position: absolute;
  float: left;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}
.login .lgbox {
  top: 6.85333rem;
}
.login .lgbox,
.login .lgbox .leftct {
  height: 9.2rem;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}
.login .lgbox .leftct {
  width: 7.73333rem;
  background: hsla(0, 0%, 100%, 0.3);
  border-radius: 0.26667rem 0 0 0.26667rem;
  position: relative;
  float: left;
  padding: 0 0.53333rem;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}
.login .lgbox .leftct .wechatLogin {
  position: absolute;
  width: 2.45333rem;
  height: 0.85333rem;
  line-height: 0.8rem;
  text-align: left;
  padding-left: 0.29333rem;
  font-size: 0.32rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #fff;
  top: 0.34667rem;
  right: 0.48rem;
  background: url(data:image/png;base64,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)
    no-repeat 50%;
  background-size: cover;
}
.login .lgbox .leftct .lgttit {
  width: 100%;
  margin: 0.66667rem 0 0.53333rem 0;
}
.login .lgbox .leftct .lgttit,
.login .lgbox .leftct .lgttit div {
  height: 0.53333rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}
.login .lgbox .leftct .lgttit div {
  width: 50%;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
  font-size: 0.53333rem;
  color: #fff;
  font-weight: 700;
}
.login .lgbox .leftct .lgttit div:nth-child(2) {
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  font-size: 0.32rem;
}
.login .lgbox .leftct .lgttit div img {
  width: 0.16rem;
  height: 0.29333rem;
  margin-left: 0.13333rem;
}
.login .lgbox .leftct .input {
  width: 6.93333rem;
  height: 1.2rem;
  display: flex;
  align-content: center;
  background: rgba(0, 0, 0, 0.4);
  border-radius: 0.6rem;
  margin-bottom: 0.26667rem;
  font-size: 0.37333rem;
  color: #fff;
  position: relative;
  font-weight: 500;
  -moz-user-select: text;
  -ms-user-select: text;
  user-select: text;
  -webkit-user-select: text;
}
.login .lgbox .leftct .input .icos {
  width: 0.66667rem;
  height: 0.66667rem;
  margin: 0.26667rem;
  margin-right: 0.21333rem;
}
.login .lgbox .leftct .input input {
  
  height: 1.2rem;
  background: transparent;
  margin-left: 0.10667rem;
  color: #fff;
  outline: none;
  border: none;
}
.login .lgbox .leftct .input input::-webkit-input-placeholder {
  color: #fff;
  opacity: 0.5;
  font-size: 0.37333rem;
}
.login .lgbox .leftct .input .eyes {
  width: 0.53333rem;
  height: auto;
  position: absolute;
  right: 0.53333rem;
  top: 0.42667rem;
}
.login .lgbox .leftct .input .yzm {
  width: 2.93333rem;
  height: 1.06667rem;
  position: absolute;
  right: 0.06667rem;
  z-index: 200;
  top: 0.06667rem;
  border-radius: 0.6rem;
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANwAAABQCAMAAABF9usQAAABAlBMVEUAAAD////////////////////////////////////////////////////////////////////////////CwsJ4eHjAwMDZ2dm+vr/6+vvBwcG4uLr39/jh4eHGxsa8vL2rq6y6u7yOj5R8fHx2d3qhoqjJycro6OnKysr5+fnR0dHNzc2en6V2eofk5OXW1tfw8PDd3d21tbd9gIv09PWkpap/gID8/PyxsbSsrLCjpKqLjZXs7e2Vlpqvr7Koqa2Ojo+Ghojh4uXd3uGnp6t4eoJ5en2am6CQk5qChY2AgonR0tbLzdKytLyys7d1d3+prLWFiJG/wcelqLKMjIzx8vNkv42gAAAAE3RSTlMA3yAQ71+fz3+/j69Qb09AgJA/Pbj4SgAABjlJREFUeNrlm3lT2kAUwBNCOaRq25eEJByRiiBHAbmRq1aKVFt7f/+vUrMJvMJCUru7M9L+ZpxRJ3/w473s7nu7K/3PKM8PI3FZhidGOBqPxI4VJrGDJ2e1jhx5/neCx4kw7AOR548O2ov9MCPIz0L/qhrRe/HHbs+e+Ju2PXp/pBaKw16SCAW7He5ZRiLhoOApL4GFYr2gMlBJNoCFA/+UjAIDjYLKTDINDERDPm4yMFBTg7Asw9At1ZdzJjs5JMZtpAZiDK60H309wM4EBtCOpxsE56Se6mqadpULiF0GGEA7nm5FNRC7qjlMAkKXZQjdLrsoMFEOlsuNidzMUP0pAhNRhXJ7CWwUguVSr4ncma36cwFsHFBLLmBEfYxcpewX6CQwcrjxwoXhETDK1U0ASGfEyYXXX7sEsEJParrRNPQtckYJhyAxchDnkpQI5WacnGrdgU7L3XlykBEmB88kRAZmqEmt6UxqpyeGtSn3MQ0uZlaYnIwj5gtgh5rUbjSN2Ok75aAuTA5iTNN3kFyuqnl2xk65pDi5sML0xgVFrnO7tNN3yZXFyUGM3xtHyxn34/er2Fnb5bIC5cKu23PgAV0CTBZo52YqeQ2v7kpYI4mTg2MiFwEWUI6O3eUHtHMzNZ/PD+96QGirQuUSjpsCXKAX95n2u08rO53MDtWvreEsl3Hy0sxkxcqFFW5ZCZSaCVBa2b0lRZyRmgz6zm/lZBnVBMnBEbesBFoNAO2umpa7JMMug3C5AxwrWaHU1uyGTUpKuJzM7ZWDTTW0+zqfD6s5H5nyqJEUIAeKdAx82KZmZirpUu3b9y+FOz2gZ5IRIHckxYAPlJo7HlZMs1Er/uztrN6yRSyAOMsd8hpPYIva8pP2ervXkedt8GhnectFpDjwgVLb6NSZla0N9DSsSBc4y8WlKPBhUw2p4WffJGkCUHbc5GQpDLwp1ScnSFNX25h31FDSK13XCcXeg12FsxxwxryYnWq/MzOyXu4V6aGkNxprHk4b3SzzlAPOcmZGTXW1NbpNa9n+z1BDSTulLbkakfr1yco575ox0NaZD3S1DC4Xm0OJE7gl1yb5Ap6mnDuMGNPNyA10bCKXN7rKxSpGrl5yw8tRTgZGUM2rUYd5DcnPX/et3yaEAo6gDo0vc+/p+eKiB4QaL7kwN7nCap+qM2y9WdEaTu3fdzfSzleQbYBHfbBoec91jBF4zwAfovwm8SV6bjLrdC47zs9lZ0rqN0doOSHg5imYZcvuTzuXD8yc52rAlTjH5RfqGYZt2LZtOOib+8G1sgk4aTsPE3RMXl5EpEPggxpIxYQ1Glmuu1c0MV5dBnhEEerX+6qbwI1XvItVGkt/gN7tvtCplgNmLx8U3m0G2s2+Oe2ObQtnALdGSI27P/qGJcyOtBmkA+DCLrfcW+2BG9v9swEuFfLv7okuMHYRMa09RHcksPulLtfQo/4pdtoFtvaUMPDAx82R847WWAXTW6mcYi9akJyCW8as+Lppr5uWu9t6pvaI3PUCd0nEyEUcN079rx3vGyF/e5kjY4uzzdMsgVPHfcMdLjFyR0SOTzHu59aqphwDY0aqhLse6Wfe4x6QCDlZcokBB4Lc8ATRlEwI6esvKzvd4i2HW/5chhTabbzuhudQrLZr9x1jx10OT4Cxh46WM6Ybbihnn6ddu8vP3liasoRt+EuKgKMa9g260cejzDW77kTnLCeLPWSTq87RbUNu+fnT785IZt4OdIGHbDiUrHRafsjn87fEjZZTM94e0M37fP7zosk5LROCD7bpqbNha3jmuFFyuIYuXVc/tBYDW+jBNvaaNUsvT/qDSc5xo+VwDW0W+9N7dGOWw6RE2IuDwrZKzrLUXXK4htYtQYdJESUKTCQffVL23NxRko+AiSj/A9yNR8upFaD60IQ0MCDmeHohWG6xLod9aG5ZKeJiQXDocOq7neJiC/vQYi9NsNtlguTswdfP+ffjJo6g2IcWfN1F/EUlKzUbD28mtopk2xtbd2VRF5XYZ4RiveJnp9vN+5SxtRtUdkwrF4xXzJSgO537eznwUAoklIC9JB763y/kOsT2TC8cU6Q/J7RP0aPUgjmKwD4QTryS/gblKPLE4ycfHPkF7RdXKwgoGfUR3wAAAABJRU5ErkJggg==)
    no-repeat;
  background-size: 100% 100%;
}
.login .lgbox .leftct .input .duanxin_yzm {
  min-width: 2.18667rem;
  padding-left: 0.05333rem;
  padding-right: 0.05333rem;
  height: 0.90667rem;
  position: absolute;
  right: 0.16rem;
  z-index: 200;
  top: 0.16rem;
  border-radius: 0.45333rem;
  background: #ff904a;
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
  font-size: 0.34667rem;
  font-family: PingFang SC;
  font-weight: 700;
  color: #fff;
}
.login .lgbox .leftct .input.first.with-code {
  margin-top: 0.53333rem;
}
.login .lgbox .leftct .optionbox {
  width: 100%;
  height: 0.32rem;
  float: left;
}
.login .lgbox .leftct .optionbox > div {
  width: 50%;
  height: 0.32rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  float: left;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  color: #fff;
}
.login .lgbox .leftct .optionbox .left {
  -webkit-box-pack: start;
  -webkit-justify-content: flex-start;
  -ms-flex-pack: start;
  justify-content: flex-start;
  padding-left: 0.4rem;
}
.login .lgbox .leftct .optionbox .left img {
  width: 0.32rem;
  height: 0.32rem;
  float: left;
}
.login .lgbox .leftct .optionbox .left div {
  -webkit-box-flex: 1;
  -webkit-flex: 1;
  -ms-flex: 1;
  flex: 1;
  height: 0.32rem;
  margin-left: 0.24rem;
  font-size: 0.32rem;
  float: left;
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
.login .lgbox .leftct .optionbox .right {
  padding-right: 0.52rem;
  -webkit-box-pack: end;
  -webkit-justify-content: flex-end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  font-size: 0.32rem;
}
.login .lgbox .leftct .loginbtn {
  width: 6.66667rem;
  float: left;
  height: 1.2rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  margin-top: 0.46667rem;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  opacity: 1;
  font-size: 0.37333rem;
  color: #fff;
  background: -webkit-linear-gradient(left, #ff8846, #ffbe61);
  background: linear-gradient(90deg, #ff8846, #ffbe61);
  border-radius: 0.6rem;
}
.login .lgbox .leftct .fbstate {
  opacity: 0.5;
}
.login .lgbox .leftct .tips {
  width: 100%;
  height: 0.32rem;
  font-size: 0.32rem;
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
  color: #fff;
  float: left;
  margin-top: 0.52rem;
}
.login .lgbox .rightct {
  width: 1.46667rem;
  height: 9.2rem;
  background: rgba(0, 0, 0, 0.45);
  border-radius: 0 0.26667rem 0.26667rem 0;
  float: left;
  padding: 0 0.4rem;
  font-size: 0.37333rem;
  color: #fff;
  -webkit-writing-mode: vertical-rl;
  -ms-writing-mode: bt-rl;
  writing-mode: vertical-rl;
  text-align: center;
}
.login .lgbox .rightct img {
  width: 0.66667rem;
  height: 0.66667rem;
  display: inline-block;
  margin-bottom: 0.4rem;
}
.login .regbox {
  top: 6.85333rem;
  float: left;
  height: 9.2rem;
  box-sizing: border-box;
}
.login .regbox .leftct .input {
  background: hsla(0, 0%, 100%, 0.25);
}
.login .regbox .leftct {
  height: 9.2rem;
  padding-top: 0.53333rem;
  background: rgba(0, 0, 0, 0.45);
  border-radius: 0 0.26667rem 0.26667rem 0;
}
.login .regbox .rightct {
  height: 9.2rem;
  border-radius: 0.26667rem 0 0 0.26667rem;
  background: hsla(0, 0%, 100%, 0.3);
}
.login .botnav {
  width: 100%;
  height: 1.33333rem;
  position: absolute;
  top: 16.32rem;
  left: 0;
  float: left;
}
.login .botnav div {
  width: 50%;
  float: left;
  height: 1.33333rem;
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
  color: #fff;
  font-size: 0.32rem;
}
.video {
  float: left;
  width: 100%;
  background: rgba(0, 0, 0, 0.55);
  overflow: hidden;
}
 .van-number-keyboard {
  z-index: 999;
}
.codePop {
  top: 40%;
}
 .van-overlay {
  height: 63%;
}
.codePop {
  width: 6.93333rem;
  height: 5.2rem;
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
}
.codePop .van-password-input {
  width: 100%;
}
.codePop .van-password-input__security {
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
  margin-top: 0.64rem;
  height: 1.06667rem;
  padding: 0;
}
.codePop .van-password-input__security .van-password-input__item {
  width: 1.06667rem !important;
  height: 1.06667rem;
  background: #f3f3f6;
  border-radius: 0.13333rem;
  margin-left: 0.13333rem;
  margin-right: 0.13333rem;
}
.codePop .van-password-input__security .van-password-input__item--focus {
  border: 0.02667rem solid #ff934c !important;
}
.codePop .van-password-input__security .van-password-input__item--focus .van-password-input__cursor {
  background-color: #ff934c !important;
  width: 0.05333rem !important;
}
.codePop .close {
  position: absolute;
  top: 0.26667rem;
  right: 0.26667rem;
  width: 0.4rem;
  height: 0.4rem;
}
.codePop .tittle {
  font-size: 0.37333rem;
  font-family: PingFang SC;
  font-weight: 700;
  color: #424653;
  margin-top: 0.61333rem;
}
.codePop .coderesult {
  width: 4.69333rem;
  height: 0.69333rem;
  margin-top: 0.34667rem;
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANwAAABQCAMAAABF9usQAAABAlBMVEUAAAD////////////////////////////////////////////////////////////////////////////CwsJ4eHjAwMDZ2dm+vr/6+vvBwcG4uLr39/jh4eHGxsa8vL2rq6y6u7yOj5R8fHx2d3qhoqjJycro6OnKysr5+fnR0dHNzc2en6V2eofk5OXW1tfw8PDd3d21tbd9gIv09PWkpap/gID8/PyxsbSsrLCjpKqLjZXs7e2Vlpqvr7Koqa2Ojo+Ghojh4uXd3uGnp6t4eoJ5en2am6CQk5qChY2AgonR0tbLzdKytLyys7d1d3+prLWFiJG/wcelqLKMjIzx8vNkv42gAAAAE3RSTlMA3yAQ71+fz3+/j69Qb09AgJA/Pbj4SgAABjlJREFUeNrlm3lT2kAUwBNCOaRq25eEJByRiiBHAbmRq1aKVFt7f/+vUrMJvMJCUru7M9L+ZpxRJ3/w473s7nu7K/3PKM8PI3FZhidGOBqPxI4VJrGDJ2e1jhx5/neCx4kw7AOR548O2ov9MCPIz0L/qhrRe/HHbs+e+Ju2PXp/pBaKw16SCAW7He5ZRiLhoOApL4GFYr2gMlBJNoCFA/+UjAIDjYLKTDINDERDPm4yMFBTg7Asw9At1ZdzJjs5JMZtpAZiDK60H309wM4EBtCOpxsE56Se6mqadpULiF0GGEA7nm5FNRC7qjlMAkKXZQjdLrsoMFEOlsuNidzMUP0pAhNRhXJ7CWwUguVSr4ncma36cwFsHFBLLmBEfYxcpewX6CQwcrjxwoXhETDK1U0ASGfEyYXXX7sEsEJParrRNPQtckYJhyAxchDnkpQI5WacnGrdgU7L3XlykBEmB88kRAZmqEmt6UxqpyeGtSn3MQ0uZlaYnIwj5gtgh5rUbjSN2Ok75aAuTA5iTNN3kFyuqnl2xk65pDi5sML0xgVFrnO7tNN3yZXFyUGM3xtHyxn34/er2Fnb5bIC5cKu23PgAV0CTBZo52YqeQ2v7kpYI4mTg2MiFwEWUI6O3eUHtHMzNZ/PD+96QGirQuUSjpsCXKAX95n2u08rO53MDtWvreEsl3Hy0sxkxcqFFW5ZCZSaCVBa2b0lRZyRmgz6zm/lZBnVBMnBEbesBFoNAO2umpa7JMMug3C5AxwrWaHU1uyGTUpKuJzM7ZWDTTW0+zqfD6s5H5nyqJEUIAeKdAx82KZmZirpUu3b9y+FOz2gZ5IRIHckxYAPlJo7HlZMs1Er/uztrN6yRSyAOMsd8hpPYIva8pP2ervXkedt8GhnectFpDjwgVLb6NSZla0N9DSsSBc4y8WlKPBhUw2p4WffJGkCUHbc5GQpDLwp1ScnSFNX25h31FDSK13XCcXeg12FsxxwxryYnWq/MzOyXu4V6aGkNxprHk4b3SzzlAPOcmZGTXW1NbpNa9n+z1BDSTulLbkakfr1yco575ox0NaZD3S1DC4Xm0OJE7gl1yb5Ap6mnDuMGNPNyA10bCKXN7rKxSpGrl5yw8tRTgZGUM2rUYd5DcnPX/et3yaEAo6gDo0vc+/p+eKiB4QaL7kwN7nCap+qM2y9WdEaTu3fdzfSzleQbYBHfbBoec91jBF4zwAfovwm8SV6bjLrdC47zs9lZ0rqN0doOSHg5imYZcvuTzuXD8yc52rAlTjH5RfqGYZt2LZtOOib+8G1sgk4aTsPE3RMXl5EpEPggxpIxYQ1Glmuu1c0MV5dBnhEEerX+6qbwI1XvItVGkt/gN7tvtCplgNmLx8U3m0G2s2+Oe2ObQtnALdGSI27P/qGJcyOtBmkA+DCLrfcW+2BG9v9swEuFfLv7okuMHYRMa09RHcksPulLtfQo/4pdtoFtvaUMPDAx82R847WWAXTW6mcYi9akJyCW8as+Lppr5uWu9t6pvaI3PUCd0nEyEUcN079rx3vGyF/e5kjY4uzzdMsgVPHfcMdLjFyR0SOTzHu59aqphwDY0aqhLse6Wfe4x6QCDlZcokBB4Lc8ATRlEwI6esvKzvd4i2HW/5chhTabbzuhudQrLZr9x1jx10OT4Cxh46WM6Ybbihnn6ddu8vP3liasoRt+EuKgKMa9g260cejzDW77kTnLCeLPWSTq87RbUNu+fnT785IZt4OdIGHbDiUrHRafsjn87fEjZZTM94e0M37fP7zosk5LROCD7bpqbNha3jmuFFyuIYuXVc/tBYDW+jBNvaaNUsvT/qDSc5xo+VwDW0W+9N7dGOWw6RE2IuDwrZKzrLUXXK4htYtQYdJESUKTCQffVL23NxRko+AiSj/A9yNR8upFaD60IQ0MCDmeHohWG6xLod9aG5ZKeJiQXDocOq7neJiC/vQYi9NsNtlguTswdfP+ffjJo6g2IcWfN1F/EUlKzUbD28mtopk2xtbd2VRF5XYZ4RiveJnp9vN+5SxtRtUdkwrF4xXzJSgO537eznwUAoklIC9JB763y/kOsT2TC8cU6Q/J7RP0aPUgjmKwD4QTryS/gblKPLE4ycfHPkF7RdXKwgoGfUR3wAAAABJRU5ErkJggg==)
    no-repeat;
  background-size: 100% 100%;
}
.codePop .tips {
  font-size: 0.29333rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #a2a6ba;
  margin-top: 0.4rem;
}
.needFourPhonePop {
  width: 7.6rem;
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
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}
.needFourPhonePop .mrak {
  width: 3.2rem;
  height: 0.13333rem;
  background: -webkit-linear-gradient(left, #f08448, #ffc170);
  background: linear-gradient(90deg, #f08448, #ffc170);
}
.needFourPhonePop .tittle {
  font-size: 0.42667rem;
  font-family: PingFang SC;
  font-weight: 700;
  color: #282b35;
  margin-top: 0.53333rem;
  margin-bottom: 0.48rem;
}
.needFourPhonePop .center {
  font-size: 0.34667rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #7e88ad;
  line-height: 0.56rem;
  width: 6.02667rem;
}
.needFourPhonePop .bottomHandle {
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.needFourPhonePop .bottomHandle,
.needFourPhonePop .bottomHandle .fourPhoneCodeInput {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}
.needFourPhonePop .bottomHandle .fourPhoneCodeInput {
  width: 4.02667rem;
  height: 1.17333rem;
  background: #f5f6fa;
  border-radius: 0.34667rem;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  font-size: 0.34667rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #424653;
  outline: none;
  border: none;
  padding-left: 0.32rem;
}
.needFourPhonePop .bottomHandle .fourPhoneCodeInput::-webkit-input-placeholder {
  color: #a2a6ba;
}
.needFourPhonePop .bottomHandle .fourPhoneCodeInput::-moz-placeholder {
  color: #a2a6ba;
}
.needFourPhonePop .bottomHandle .fourPhoneCodeInput:-ms-input-placeholder {
  color: #a2a6ba;
}
.needFourPhonePop .bottomHandle .fourPhoneCodeInput::placeholder {
  color: #a2a6ba;
}
.needFourPhonePop .bottomHandle .sure {
  width: 2.10667rem;
  height: 1.17333rem;
  background: -webkit-linear-gradient(left, #f08448, #ffc170);
  background: linear-gradient(90deg, #f08448, #ffc170);
  opacity: 0.5;
  border-radius: 0.34667rem;
  margin-left: 0.24rem;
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
  font-size: 0.42667rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #fff;
  margin-top: 0.64rem;
  margin-bottom: 0.61333rem;
}
.needFourPhonePop .bottomHandle .sureActive {
  opacity: 1;
}
input {
  font-family: SF Pro SC, SF Pro Text, SF Pro Icons, PingFang SC, Helvetica Neue, Helvetica, Arial, sans-serif !important;
}
@media screen and (max-height: 667px) {
  .c7lglg {
    top: 1.06667rem !important;
  }
  .lgbox {
    top: 4rem !important;
  }
  .botnav {
    top: 13.33333rem !important;
  }
  .regTypeByPhoneText {
    top: 3.46667rem !important;
  }
}
.video{
    float: left;
    width: 100%;
    background: rgba(0, 0, 0, .55);
    overflow: hidden;
    height: 100vh;
}
</style>
