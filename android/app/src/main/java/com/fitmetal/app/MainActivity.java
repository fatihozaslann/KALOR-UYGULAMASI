package com.fitmetal.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import io.capawesome.capacitorjs.plugins.mlkit.barcodescanning.BarcodeScannerPlugin;
import app.capgo.pedometer.CapacitorPedometerPlugin;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // @capacitor-mlkit/barcode-scanning plugin'ini açıkça kaydet
        registerPlugin(BarcodeScannerPlugin.class);
        // Pedometer plugin'ini kaydet
        registerPlugin(CapacitorPedometerPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
