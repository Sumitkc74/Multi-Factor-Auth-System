# duo_routes.py
from flask import Blueprint, current_app, jsonify, request, session
from duo_client import Auth
from duo_config import DUO_IKEY, DUO_SKEY, DUO_HOST
from user_model import update_last_login

duo_bp = Blueprint('duo', __name__)

@duo_bp.route('/send-sms', methods=['POST'])
def send_sms():
    username = session.get('pending_username')

    if not username:
        return jsonify({'error': 'Complete password login before requesting MFA'}), 401

    try:
        duo = Auth(ikey=DUO_IKEY, skey=DUO_SKEY, host=DUO_HOST)
        response = duo.auth(
            factor='sms',
            username=username,
            device='auto'
        )

        if response.get('status') == 'sent':
            return jsonify({'message': 'SMS passcode sent'}), 200
        else:
            return jsonify({'error': 'Failed to send SMS'}), 401

    except Exception as e:
        print(f"[!] Error in Duo SMS: {e}")
        current_app.logger.exception("Duo SMS request failed")
        return jsonify({'error': 'Unable to send SMS passcode'}), 502

@duo_bp.route('/verify-otp', methods=['POST'])
def verify_otp():
    data = request.get_json(silent=True) or {}
    username = session.get('pending_username')
    code = data.get('code') if isinstance(data, dict) else None

    if not username:
        return jsonify({'error': 'Complete password login before verifying MFA'}), 401
    if not isinstance(code, str) or not code.strip() or len(code.strip()) > 10:
        return jsonify({'error': 'A valid verification code is required'}), 400
    code = code.strip()

    try:
        duo = Auth(ikey=DUO_IKEY, skey=DUO_SKEY, host=DUO_HOST)
        response = duo.auth(
            factor='passcode',
            passcode=code,
            username=username
        )

        if response.get('result') == 'allow':
            session['username'] = username
            session['mfa_verified'] = True
            session.pop('pending_username', None)
            update_last_login(username)
            return jsonify({'message': 'OTP verified'}), 200
        else:
            return jsonify({'error': 'Invalid code'}), 401

    except Exception as e:
        print(f"[!] OTP verification error: {e}")
        current_app.logger.exception("Duo OTP verification failed")
        return jsonify({'error': 'Unable to verify OTP'}), 502
