import UIKit
import Capacitor

/// Oyunun telefona özel işleri: titreşim ve kullanıcının kendi iCloud hesabındaki küçük yedek.
/// Yedek yalnızca kullanıcının iCloud alanındadır; geliştirici bu veriye erişemez.
@objc(YerliPlugin)
class YerliPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "YerliPlugin"
    let jsName = "Yerli"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "titre", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "yedekYaz", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "yedekOku", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "yedekSil", returnType: CAPPluginReturnPromise)
    ]
    private let onek = "dp_y_"
    private var hafif: UIImpactFeedbackGenerator?
    private var orta: UIImpactFeedbackGenerator?
    private var sert: UIImpactFeedbackGenerator?
    private var bildirim: UINotificationFeedbackGenerator?
    private var depo: NSUbiquitousKeyValueStore { NSUbiquitousKeyValueStore.default }

    override func load() {
        depo.synchronize()
    }

    @objc func titre(_ call: CAPPluginCall) {
        let tur = call.getString("tur") ?? "hafif"
        DispatchQueue.main.async {
            switch tur {
            case "orta":
                if self.orta == nil { self.orta = UIImpactFeedbackGenerator(style: .medium) }
                self.orta?.impactOccurred()
                self.orta?.prepare()
            case "sert":
                if self.sert == nil { self.sert = UIImpactFeedbackGenerator(style: .heavy) }
                self.sert?.impactOccurred()
                self.sert?.prepare()
            case "basari", "uyari", "hata":
                if self.bildirim == nil { self.bildirim = UINotificationFeedbackGenerator() }
                self.bildirim?.notificationOccurred(tur == "basari" ? .success : tur == "uyari" ? .warning : .error)
                self.bildirim?.prepare()
            default:
                if self.hafif == nil { self.hafif = UIImpactFeedbackGenerator(style: .light) }
                self.hafif?.impactOccurred()
                self.hafif?.prepare()
            }
            call.resolve()
        }
    }

    /// Her cihaz yalnız kendi kaydını yazar; en yeni üç cihazın kaydı tutulur.
    @objc func yedekYaz(_ call: CAPPluginCall) {
        guard let cihaz = call.getString("cihaz"), let veri = call.getString("veri"),
              cihaz.count <= 24, veri.utf8.count < 300_000 else {
            call.reject("boyut")
            return
        }
        let zaman = Date().timeIntervalSince1970
        depo.set(["t": zaman, "v": veri] as [String: Any], forKey: onek + cihaz)
        let eskiler = depo.dictionaryRepresentation.keys.filter { $0.hasPrefix(onek) }
            .sorted { self.yas($0) > self.yas($1) }
        for k in eskiler.dropFirst(3) { depo.removeObject(forKey: k) }
        call.resolve(["tamam": depo.synchronize()])
    }

    private func yas(_ k: String) -> Double {
        (depo.dictionary(forKey: k)?["t"] as? Double) ?? 0
    }

    @objc func yedekOku(_ call: CAPPluginCall) {
        depo.synchronize()
        var liste: [[String: Any]] = []
        for k in depo.dictionaryRepresentation.keys where k.hasPrefix(onek) {
            if let d = depo.dictionary(forKey: k), let v = d["v"] as? String {
                liste.append(["cihaz": String(k.dropFirst(onek.count)), "t": (d["t"] as? Double) ?? 0, "veri": v])
            }
        }
        call.resolve(["liste": liste])
    }

    @objc func yedekSil(_ call: CAPPluginCall) {
        for k in depo.dictionaryRepresentation.keys where k.hasPrefix(onek) { depo.removeObject(forKey: k) }
        call.resolve(["tamam": depo.synchronize()])
    }
}

class OyunViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(YerliPlugin())
    }
}
