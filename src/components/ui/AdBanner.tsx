import { ExternalLink } from 'lucide-react';
import ad1 from '../../assets/reklama1.png';
import ad2 from '../../assets/reklama2.png';
import ad3 from '../../assets/reklama3.png';
import ad4 from '../../assets/reklama4.png';

const link3 =
  'https://yandex.ru/an/count/W_0ejI_zOoVX2LbK11KV02EtrSxRbgAufobyKk1F-qH-Rn002SSHJ7fnPmWyG02Ki-vI5vdHU4x0d40Ldm3N6oQWms0bjumXqDXqGjTsY83N8w2RK3BJ0LOgbGTqAG64rXlkVFsErnlkS6qerFwf2Y7nv3vG5T2U4pa86mK87sYFVM8Amea2n4yH4i_q-SobKwdzKnKAaX74SsIaH2F9MlsveLJb-R51WuZdvuOI4O-roAZevuRI4O_pvmY9n_bJ5K8Aui6VE1wLsiySdpwdU8u_f_PFLOZgVFvKXOvuVcpGu74-dr5fz6ddq9-ga0oUw0szeJVKblvKXO9ubf16MAj2IKL2jTALYXHaBH8Y-adY-RcXbEICuZz4H4OdQlnPvxQA2NuqK54FKOM2h4SkVf2iHTO7VeAUG3yqagmjVegCY8YCJloeQF4p0dM2AvBLWfyYgWPBHZTg6a5K92Mh5UbAmeZ8Y6WfI4WfY8fqnBJR0LCsVzZci2HGG-dpAG900pjWq74qyLVLmG5RxgfqTYWB89zBE9yBQB8i82p4fQa0hH0NR05Q8IvC1MY5kEW5Q8KWpmLeXI0d2z1IC9AtuxpeOwrSG9PQ1oJdwm1Dmht2H9Mgd2xDX0ZPcGaaN1cW6i-90tpbA5e4ZP0qmeqa7WXGj9Z1mVeeJbbmrLmWtDQDr_ULUGMMosYJFsxsDoabFBuVpkSR9Xjl1YvpDhiFRB81x3Ty0zZ0jSEBGJPiVHrXurU3kEbaAakhOSUW2-3bW6VaZcjip6C93JVDYGaSGrHGHo27EQ5GuaWiW2y7j5PVMNmLDYLDRMQGKgPWqCP4wiYYvRrWnkc2l4BOemgYe8MjXHq6D95oSmLCmKnJsB8fOH93RkhOEoOz2nOZfcDqxtc54osV0jF5cK8XEkH1sg2fPw7vpS1bhidDm6MkkVlV682KxXSV4Adum_wBnvGF_k3FoF-Mk8FxtX9tS9-x0ghAt-b7CBclzLaag_oipo9PXMacOOHPPYwzpELkzUgwhcDfymMl6K-ERfIXmHocS8tHEuSfN6EDNszU4lgoNmlqbddoB-CYelinxS4Aa0tHClilzEshUvcGO6dpsZy9HRiewRFUwxxCXTm5gtOVZqTtW7-vKgbKXe1b0o3xlr3-47Ram895n6SfCFm8XxFmJVf3in1nM-Zlxg0v3pg_k6ujrdZL_bsUW2NiSObB70dHoN94YH6DEiYNHJNc-h1IPp7tmw4zqlKC24Zo_tNTIGazzSjlFwOd_RC2pYMfug-a1hTc1DIBlE6ECCNLVSd3C-5Hk-GCd4rLppQtN9KXfOZJ068Mm0X-_8FmNOchg1fiImi0~2?test-tag=3823551685853217&banner-sizes=eyIxOTI0ODQ5MDQyNDkzODY0OTIyIjoiMjg3eDI2MyJ9&ctime=1794071139281&actual-format=13&pcodever=1307435&banner-test-tags=eyIxOTI0ODQ5MDQyNDkzODY0OTIyIjoiMjUzOTcwIn0%3D&rendered-direct-assets=eyIxOTI0ODQ5MDQyNDkzODY0OTIyIjoxMDQ4NjMzfQ&width=287&height=531&stat-id=1&pcode-active-testids=1735775%2C0%2C2%3B1736026%2C0%2C72';
const link4 =
  'https://yandex.ru/an/count/WumejI_zOoVX2LdN0_KR04Cnlr0KqnFH4tZUO-SdVA8ey0q28E4uWaalxWo11mY0SjPTwY8Xm0YpG84loxN5kWJC2LJnXWdeC5Z9BMC8D3QTqBaf8k3r2EWcFh2vbKgbye0k9O3GGf_FvSwUxNVkVDVNpjVlUBtX3jU6GksVt0Ug0jfp8WTXem3X0-snJqn1E560-95XHLf26c6j2YKL2TLALofIaBL8YCZv_9bnb2CwTKAXqjpflADJEpg5FgVsJrK8A4V-d4QZqAcTGt-gGZAUznINGctf3z3F5UadwKSfwSOGjOZwGrMYLd-0h3QCb9QeFrOhqlM8Y1gaP6G4L5jh20rPQmWfKOUMY8IIYko0APi_R4TYr70eVJwbnWTyJ1Xq74tyLNLmm9QxAfqT9XgvX4XnmMM93fEo0FAvXFEvW2RB0i92N9eAq0fnmHQW5UB2L81MY8jUW5O8ybo0LWXoiW3j06XsR4-ya95O5P2brW79-Pe030Ben26dAwTBCzbZ8cSY3FO1rGANXG6-SXGjgbBeD4NE0m6A5ZCuM1_5AGkkcWk4sxhnTk0csP9Y0dY5y6O_8i9OZ2rrFjymsNWpS9cpsNrWamrWl-4Rm0Qkxm9xSTkmzNM4L8aQn4qdKrbQ3Ji6NG0l1pmZTrnZOnvBQBXfJapW6AA2EW8vp0c54aTY0NpHOAtLb-whi2bfQZE3b385WnQd2_8AOOygY88MjXPsx0n2cTbIkBa2fc2cAMoPXEc88JTrx1sJ7WKM8wPZT9Wl1siVrb0OvbDWkZXJA4I7F4WRDFKiDByPkCmrkHcup3Lt_nj_K-0NPx1z_65QK8lJ1zz8gVhV08RuVMy0G_m-Lm0WKFukH7R-MXHnJJ-B8gw9QQPGXLbcBhtCvMxrwhgkOsap364K5ovqemmDjXdBew9tcx4yAgf4RsRs-V8dGso2zUHVbgJGoezf3rO0JH9jzrzet5eHBTEG9rDU-oS9tTx4FkkzxijSo5smQlVnU7G7-9ShbKfb25WsKBIPJfIVByS2NJ8SW0i2BVmCXxFaDydtyKydRxdUwTnX7cp-mFXIilkf_LsU2rFOuwAMMCaQauLzOGRuT2PlzDJ0jYkjSQD4guQvri5oRJ2J6KZBbEIxCpygH85KMt7AviYSGLV_O2zd5PvZf-Ts_mGT5EJqcjsr3YKWuHjfcFa5M51EVn2-IxkAQjkVj000~2?test-tag=3823551685591073&banner-sizes=eyIxOTI1OTYwNjYxNjM0MjgzMDc4IjoiMjg3eDI2MyJ9&ctime=1794071274892&actual-format=13&pcodever=1307435&banner-test-tags=eyIxOTI1OTYwNjYxNjM0MjgzMDc4IjoiMTIyODk4In0%3D&rendered-direct-assets=eyIxOTI1OTYwNjYxNjM0MjgzMDc4IjoxMDQ4NjMzfQ&width=287&height=532&stat-id=1&pcode-active-testids=1735775%2C0%2C2%3B1736026%2C0%2C72';

const allAds = [
  {
    id: 1,
    image: ad1,
    link: 'https://www.kaspersky.ru/',
    title: '',
    footer: 'АО «Лаборатория Касперского» · 16+',
    isSimple: true,
  },
  {
    id: 2,
    image: ad2,
    link: 'https://yandex.ru/an/count/WueejI_zOoVX2Lal1EKR03FmkxcFJy_JHqLKcYA5ZpFg4zqW01AE8vY681-_HFZZCjTTwYAqseyj2PWJgE8D4z1Xi99RnX1eR3gXEzk1WDSZe9jeWMO11ALIUK2N4a1eeS_dScVFzZjttd3dwtUytd272u0gzGO9F4hMeXnFfms5yj3W0U9vEcqerFuniigmLeMIYeHgfIiLASXQ94JqnAUt3Pr2epVqPyPH3kSTnQNJ--cCtixdFSNjAOu_ezAfRKFpEvf3RNkfI6Z8-GJnx2b1X6HLGl63GsX912Jg13yZB1K9iI218iQA-e4MjGiCMjGKM802Xz2I23yZB1K93P5OGXenP5KAiWvPaqOO4HaX7J79Ti2KpHys75T459IUWPa98eYQWa77qSHVLGS7RBchqjcXB81yBk5yBg39ie2m49Uc0hH2NB05Q8MuC1MW5UAY5w0LWZmNe1M2d2n0wq5KaQSglh4mZmAor3eWELyJv2U4ZLvIO93JJSAIbiK44hOXEKYWdGRuob6q0AAHGRKgvO7WWXSpE5YQDqIsCYIFJU4RRr40ooaWICxd6oORRmOkSpQx3soo0UmtV0FOmFN0Jch3rjSH-b3K86uwcShIQjWnw09uYyvBgDI8EU0PkUCQ6_DOGiDDSs82nn0Lr178OKueb3WI2-3B0Lth1LTXKzBKPWOfPGe6BKuNv1N27bKG1IriBUn0G2jlPalXvWhO4EeCB4PCn-WSg6qPR63Am0nC5sSAXUYG1sc3ffw5vZS3bxacDmENkURkVwDFz7vnXgwt7tuWKEk39-pj_MyJYDZtDe68VIuCdvE_WnWV-LeETbz-beFT5wRvmoApp5nwBnH6lc4jitHa69UMfMxrwhgkOsdp134MkoLqux-R6jFxp9F4HdhhwQptvXo-pDoxj9xibJ26y_oOzc04icB0ilz2vTQwO-oEggpNUYIEY-L0dmNnrWS9ziIElEPrN-P2xe9Lku_7epl0lrofL2f3m09ZWlr9A3_E1YI6B5KeWmOj_0Q7y_0DDK6pu7elb13UBq5DvBPAYQ224qU8gDJUbbetLLdcoZ88j6S49CTHbeQDpLpLmSn7Kt2RTnVOCFN9bvhpnJY3docJUUH8W2etxOs8S0PK45TUuL1gjH0G5lszbSTrcV8uuYDoQn2hpd0GrqtBE7FLI6UzQv4zASsRfa6tG-6lg0peC0a0~2?test-tag=3823551685853217&banner-sizes=eyIxOTI2MjQxNzMzOTU4NTA5NTA4IjoiMjg3eDI2MyJ9&ctime=1794070025732&actual-format=13&pcodever=1307435&banner-test-tags=eyIxOTI2MjQxNzMzOTU4NTA5NTA4IjoiNTczNjEifQ%3D%3D&rendered-direct-assets=eyIxOTI2MjQxNzMzOTU4NTA5NTA4IjoxMDQ4NjMzfQ&width=287&height=531&stat-id=1&pcode-active-testids=1735775%2C0%2C2%3B1736026%2C0%2C72',
    title: 'Проверь свои знания современных видеокарт!',
    footer: 'mrqz.me РЕКЛАМА · 16+',
    isSimple: false,
  },
  {
    id: 3,
    image: ad3,
    link: link3,
    title: 'Бесплатно попробуй профессии в IT',
    footer: 'practicum.yandex.ru РЕКЛАМА · 16+',
    isSimple: false,
  },
  {
    id: 4,
    image: ad4,
    link: link4,
    title: 'Бесплатный эфир Аналитик данных – SQL, BI, Python',
    footer: 'simulative.ru РЕКЛАМА · 16+',
    isSimple: false,
  },
];

export function AdBannerList({ count = 0 }: { count?: number }) {
  if (count <= 0) return null;

  const adsToShow = [];
  for (let i = 0; i < count; i++) {
    const reversedIndex = 3 - (i % 4);
    adsToShow.push(allAds[reversedIndex]);
  }

  return (
    <div className="flex flex-col gap-4">
      {adsToShow.map((ad, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-lg bg-white shadow-sm border hover:shadow-md transition"
        >
          <div className="flex items-center justify-between px-3 py-1.5 bg-gray-50 text-[10px] text-gray-400 uppercase tracking-wider">
            <span>Реклама</span>
          </div>

          <a
            href={ad.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <img
              src={ad.image}
              alt="Реклама"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              className="pointer-events-none w-full object-cover"
            />
          </a>

          {ad.isSimple ? (
            <div className="p-2 text-center text-[10px] text-gray-400 border-t">
              {ad.footer}
            </div>
          ) : (
            <a
              href={ad.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between border-t p-3 hover:bg-gray-50 transition"
            >
              <div>
                <h4 className="text-sm font-bold text-gray-900 leading-tight">
                  {ad.title}
                </h4>
                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-pink-500"></span>
                  {ad.footer}
                </p>
              </div>
              <ExternalLink size={20} className="text-blue-500 shrink-0 ml-2" />
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
