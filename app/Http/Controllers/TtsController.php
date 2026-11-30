<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class TtsController extends Controller
{
    public function ping(): JsonResponse
    {
        return response()->json(['status' => 'ok', 'app' => 'SIJapanese']);
    }

    public function proxy(Request $request): Response|BinaryFileResponse
    {
        $text = trim($request->query('q', ''));
        if (empty($text)) {
            return response('', 400);
        }

        $hash = md5($text);
        $cacheDir = storage_path('app/tts_cache');

        if (! is_dir($cacheDir)) {
            @mkdir($cacheDir, 0755, true);
        }

        $cacheFile = $cacheDir.'/'.$hash.'.mp3';

        if (! file_exists($cacheFile)) {
            $urls = [
                'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ja&q='.urlencode($text),
                'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=ja&q='.urlencode($text),
            ];
            $data = null;

            foreach ($urls as $url) {
                $ctx = stream_context_create([
                    'http' => [
                        'header' => "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)\r\n",
                        'timeout' => 6,
                    ],
                ]);
                $data = @file_get_contents($url, false, $ctx);
                if ((! $data || strlen($data) <= 100) && function_exists('curl_init')) {
                    $ch = curl_init($url);
                    curl_setopt_array($ch, [
                        CURLOPT_RETURNTRANSFER => true,
                        CURLOPT_FOLLOWLOCATION => true,
                        CURLOPT_TIMEOUT => 6,
                        CURLOPT_USERAGENT => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                    ]);
                    $data = curl_exec($ch);
                    curl_close($ch);
                }
                if ($data && strlen($data) > 100) {
                    @file_put_contents($cacheFile, $data);
                    break;
                }
            }
        }

        if (file_exists($cacheFile)) {
            return response()->file($cacheFile, [
                'Content-Type' => 'audio/mpeg',
                'Cache-Control' => 'public, max-age=86400',
            ]);
        }

        return response('', 404);
    }
}
